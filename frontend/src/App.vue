<script>
import { ensureUserSession } from "./utils/session";

export default {
  onLaunch() {
    ensureUserSession();
  }
};
</script>

<style>
page {
  font-family: "PingFang SC", "Microsoft YaHei", sans-serif;
  background: linear-gradient(160deg, #fff7ed 0%, #fdf2f8 50%, #eff6ff 100%);
  color: #1f2937;
}

* {
  box-sizing: border-box;
}
</style>
