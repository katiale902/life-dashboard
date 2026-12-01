// Client accepts a configured Supabase SDK instance; never an admin key.
export function createCloudSync(client, validate) {
  async function member() {
    const {data,error}=await client.auth.getUser();
    if(error || !data?.user || data.user.is_anonymous) throw new Error("Sign in required");
    const id=data.user.id;
    const result=await client.from("dashboard_members").select("user_id").eq("user_id",id).maybeSingle();
    if(result.error || !result.data) throw new Error("Invitation required");
    return id;
  }
  async function load() {
    const id=await member();
    const {data,error}=await client.from("dashboard_snapshots").select("payload,revision").eq("user_id",id).maybeSingle();
    if(error) throw error;
    if(data && !validate(data.payload)) throw new Error("Invalid stored dashboard");
    return data ? {...data,userId:id} : {payload:null,revision:0,userId:id};
  }
  async function save(payload, previous) {
    if(!validate(payload)) throw new Error("Invalid dashboard");
    const id=await member();
    if(previous?.userId!==id || !Number.isSafeInteger(previous.revision) || previous.revision<0) throw new Error("Reload your dashboard before saving");
    const table=client.from("dashboard_snapshots");
    const query=previous.revision===0 ? table.insert({payload}) : table.update({payload}).eq("user_id",id).eq("revision",previous.revision);
    const {data,error}=await query.select("revision").maybeSingle();
    if(error) throw error;
    if(!data) throw new Error("Conflicting update; reload before saving");
    return {revision:data.revision,userId:id};
  }
  return {load,save};
}
