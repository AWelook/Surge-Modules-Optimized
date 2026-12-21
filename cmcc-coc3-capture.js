// 中国移动 AI豆苗凭证抓取（Surge http-request）
// 触发：client.app.coc.10086.cn/cache_server/api/cache 请求
// 保存 Cookie 请求头到 $persistentStore（cmcc_coc3_cookie），只在本机存储。
(function () {
  try {
    var headers = ($request && $request.headers) || {};
    var cookie = headers["Cookie"] || headers["cookie"] || "";
    if (cookie) {
      var old = $persistentStore.read("cmcc_coc3_cookie");
      if (old !== cookie) {
        $persistentStore.write(cookie, "cmcc_coc3_cookie");
        $notification.post("中国移动", "AI豆苗凭证已更新", "coc3 cookie 已保存到本地");
      }
    }
  } catch (e) {}
  $done({});
})();
