export enum ToolNames {
  CREATE_TIMEWEB_APP = "create_timeweb_app",
  GET_ALLOWED_PRESETS = "get_allowed_presets",
  ADD_VCS_PROVIDER = "add_vcs_provider",
  GET_VCS_PROVIDERS = "get_vcs_providers",
  GET_VCS_PROVIDER_REPOSITORIES = "get_vcs_provider_repositories",
  GET_VCS_PROVIDER_BY_REPOSITORY_URL = "get_vcs_provider_by_repository_url",
  GET_DEPLOY_SETTINGS = "get_deploy_settings",
  CREATE_FLOATING_IP = "create_floating_ip",
  CREATE_VPC = "create_vpc",
  GET_VPCS = "get_vpcs",
  CREATE_DATABASE = "create_database",
  GET_DATABASE_PRESETS = "get_database_presets",
  // SSH Keys
  CREATE_SSH_KEY = "create_ssh_key",
  GET_SSH_KEYS = "get_ssh_keys",
  DELETE_SSH_KEY = "delete_ssh_key",
  // Projects
  CREATE_PROJECT = "create_project",
  GET_PROJECTS = "get_projects",
  DELETE_PROJECT = "delete_project",
  ADD_RESOURCE_TO_PROJECT = "add_resource_to_project",
  // S3 Storage
  CREATE_BUCKET = "create_bucket",
  GET_BUCKETS = "get_buckets",
  DELETE_BUCKET = "delete_bucket",
  UPDATE_BUCKET = "update_bucket",
  // Domains
  CREATE_DOMAIN = "create_domain",
  GET_DOMAINS = "get_domains",
  DELETE_DOMAIN = "delete_domain",
  ADD_DNS_RECORD = "add_dns_record",
  // Servers
  CREATE_SERVER = "create_server",
  GET_SERVERS = "get_servers",
  GET_SERVER = "get_server",
  DELETE_SERVER = "delete_server",
  PERFORM_SERVER_ACTION = "perform_server_action",
  // Balancers
  CREATE_BALANCER = "create_balancer",
  GET_BALANCERS = "get_balancers",
  DELETE_BALANCER = "delete_balancer",
  CREATE_BALANCER_RULE = "create_balancer_rule",
  // Firewall
  CREATE_FIREWALL_GROUP = "create_firewall_group",
  GET_FIREWALL_GROUPS = "get_firewall_groups",
  CREATE_FIREWALL_RULE = "create_firewall_rule",
  ADD_RESOURCE_TO_FIREWALL = "add_resource_to_firewall",
}
