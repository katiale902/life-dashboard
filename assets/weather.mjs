const MAX_AGE=30*60*1000;
async function json(url,fetcher){
  const res=await fetcher(url,{credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(10000)});
  if(!res.ok)throw Error('Weather request failed');
  return res.json();
}
export async function findCities(query,fetcher=fetch){
  const name=String(query).trim();
  if(name.length<2||name.length>100)throw Error('Invalid city');
  const url=new URL('https://geocoding-api.open-meteo.com/v1/search');
  url.search=new URLSearchParams({name,count:'5',language:'en',format:'json'});
  const body=await json(url,fetcher);
  return (Array.isArray(body.results)?body.results:[]).slice(0,5).filter(c=>typeof c.name==='string'&&Number.isFinite(c.latitude)&&Math.abs(c.latitude)<=90&&Number.isFinite(c.longitude)&&Math.abs(c.longitude)<=180).map(c=>({label:[c.name,c.admin1,c.country].filter(x=>typeof x==='string'&&x).join(', '),latitude:Math.round(c.latitude*100)/100,longitude:Math.round(c.longitude*100)/100}));
}
export async function currentWeather(city,unit,fetcher=fetch){
  if(!city||!Number.isFinite(city.latitude)||Math.abs(city.latitude)>90||!Number.isFinite(city.longitude)||Math.abs(city.longitude)>180)throw Error('Invalid city');
  const u=unit==='C'?'C':'F';
  const url=new URL('https://api.open-meteo.com/v1/forecast');
  url.search=new URLSearchParams({latitude:String(city.latitude),longitude:String(city.longitude),current:'temperature_2m,weather_code',temperature_unit:u==='C'?'celsius':'fahrenheit',timezone:'auto'});
  const body=await json(url,fetcher), c=body.current;
  if(!c||!Number.isFinite(c.temperature_2m)||!Number.isInteger(c.weather_code))throw Error('Invalid weather response');
  return {label:city.label,temperature:c.temperature_2m,unit:u,code:c.weather_code,fetchedAt:Date.now()};
}
export function weatherNote(weather,now){
  if(!weather)return '';
  if(!Number.isFinite(weather.fetchedAt)||now<weather.fetchedAt||now-weather.fetchedAt>MAX_AGE)return 'Weather estimate expired. Refresh in Settings; no weather-based suggestion.';
  const wet=(weather.code>=51&&weather.code<=99);
  return weather.label+': '+weather.temperature+'°'+weather.unit+' (Open-Meteo model estimate). '+(wet?'Consider an indoor alternative for outdoor tasks. ':'')+'Check official local alerts before outdoor plans.';
}
