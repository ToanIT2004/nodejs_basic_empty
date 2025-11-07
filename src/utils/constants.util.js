const WHITELIST_DOMAINS = [
   'http://localhost:3000'
]

const FEATURE = {
   get_all_users: "get_all_users",
   get_one_user: "get_one_user",
   delete_user: "delete_user",
   get_all_roles: "get_all_role",
   get_one_role: "get_one_role",
   create_role: "create_role",
   delete_role: "delete_role",
   create_permission: "create_permission",
   get_all_permissions: "get_all_permissions",
   delete_permission: "delete_permission"
}

module.exports = {
   WHITELIST_DOMAINS, FEATURE
}