/* Public Supabase configuration (publishable key only — never put service_role here).
   All reads/deletes on submissions and private photos are locked behind Postgres RLS
   and require an authenticated admin user with app_metadata.role = "admin". */
window.SUPABASE_CONFIG = Object.freeze({
  url: "https://vwizynlvwyfcpaejdmgl.supabase.co",
  publishableKey: "sb_publishable_4F9V3DDRMtrbf_aZbstK2A_Dc4Xs1_d",
  bucket: "consented-photos"
});
