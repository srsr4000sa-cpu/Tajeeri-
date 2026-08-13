package com.tajeeri.offline;

import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.InputStream;
import java.io.ByteArrayInputStream;
import java.net.URLConnection;

public class MainActivity extends Activity {
  private static final String HOST = "tajeeri.local";
  @Override public void onCreate(Bundle state) {
    super.onCreate(state);
    WebView w = new WebView(this);
    w.getSettings().setJavaScriptEnabled(true);
    w.getSettings().setDomStorageEnabled(true);
    w.getSettings().setDatabaseEnabled(true);
    w.getSettings().setAllowFileAccess(false);
    w.getSettings().setAllowContentAccess(false);
    w.setWebViewClient(new WebViewClient() {
      @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
        String host = req.getUrl().getHost();
        if (!HOST.equals(host)) return empty();
        String path = req.getUrl().getPath();
        if (path == null || path.equals("/") || path.isEmpty()) path = "/index.html";
        if (path.contains("..")) return empty();
        try {
          InputStream in = getAssets().open("web" + path);
          String mime = URLConnection.guessContentTypeFromName(path);
          if (mime == null) {
            if (path.endsWith(".js")) mime = "application/javascript";
            else if (path.endsWith(".css")) mime = "text/css";
            else if (path.endsWith(".svg")) mime = "image/svg+xml";
            else if (path.endsWith(".woff2")) mime = "font/woff2";
            else if (path.endsWith(".json")) mime = "application/json";
            else mime = "text/html";
          }
          return new WebResourceResponse(mime, "UTF-8", in);
        } catch (Exception e) { return empty(); }
      }
      private WebResourceResponse empty() { return new WebResourceResponse("text/plain", "UTF-8", new ByteArrayInputStream(new byte[0])); }
    });
    setContentView(w);
    w.loadUrl("https://" + HOST + "/index.html");
  }
}
