# Category management

Status: design specification; UI and persistence not yet implemented.

Provide Settings > Categories with add, rename, color selection, reorder, archive, restore and remove actions. Use stable category IDs, not names, for references. Preserve existing area keys when migrating older backups. Default categories: Finance #C9DFCD, Business #D9C8EE, Career #CADCF0, Personal #F2D6E4, Health #C8E5DF, Home #F3D5C0, Education #F3E8B9, Travel #CCD0F2, Creativity #E5B9CE, Relationships #F2C2BB, Spirituality #E4C9E9, Miscellaneous #DDDCE4.

Keep category labels visible alongside colors. Validate custom colors as six-digit hex values and choose readable foreground contrast. Category changes should propagate across linked goals, tasks, projects, habits and planner entries. Each account owns its own settings.

Archive hides a category from new assignments but preserves historical records. Removal requires confirmation and reassignment of existing references to another category or Uncategorized; never cascade-delete user content. Preserve historical measurements. Test legacy backup migration, invalid colors, duplicate IDs, reassignment, archive/restore and account isolation before release.
