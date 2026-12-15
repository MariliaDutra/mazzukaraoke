package br.mazzuka.koke.org;

import android.app.Activity;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.view.KeyEvent;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

// Mazzukokê Org: o painel de quem organiza (dona e anfitrião), para celular e tablet.
// Abre o site em tela própria; tudo o que muda no site aparece aqui sozinho.
public class MainActivity extends Activity {
    static final String SITE = "https://mazzukaraoke.vercel.app";
    static final String URL = SITE + "/?org=1";
    WebView web;
    long lastBack = 0;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().setStatusBarColor(Color.parseColor("#120914"));
        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#120914"));
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setUserAgentString(s.getUserAgentString() + " MazzukokeOrg/1.0");
        web.addJavascriptInterface(new Bridge(this), "MzApp");
        web.setWebChromeClient(new WebChromeClient());   // mostra as perguntas "tem certeza?" do site
        web.setWebViewClient(new OrgClient(this));
        setContentView(web);
        if (b != null) web.restoreState(b); else web.loadUrl(URL);
    }

    void openOutside(String url) {
        try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); } catch (Exception e) { }
    }

    @Override
    public boolean onKeyDown(int code, KeyEvent e) {
        if (code == KeyEvent.KEYCODE_BACK) {
            if (web.canGoBack()) { web.goBack(); return true; }
            long now = System.currentTimeMillis();
            if (now - lastBack < 2500) finish();
            else { lastBack = now; Toast.makeText(this, "Aperte Voltar de novo para sair", Toast.LENGTH_SHORT).show(); }
            return true;
        }
        return super.onKeyDown(code, e);
    }

    @Override protected void onSaveInstanceState(Bundle b) { super.onSaveInstanceState(b); web.saveState(b); }
    @Override protected void onResume() { super.onResume(); web.onResume(); }
    @Override protected void onPause() { web.onPause(); super.onPause(); }
}

// botões "copiar" do site: usa a área de transferência do Android
class Bridge {
    final Activity a;
    Bridge(Activity a) { this.a = a; }
    @JavascriptInterface
    public void copy(final String text) {
        a.runOnUiThread(new Runnable() { public void run() {
            ClipboardManager cm = (ClipboardManager) a.getSystemService(Context.CLIPBOARD_SERVICE);
            cm.setPrimaryClip(ClipData.newPlainText("Mazzukokê", text));
        }});
    }
}

class OrgClient extends WebViewClient {
    final MainActivity a;
    OrgClient(MainActivity a) { this.a = a; }
    // páginas do Mazzukokê abrem aqui; o resto (YouTube, WhatsApp...) abre no app certo do aparelho
    @Override
    @SuppressWarnings("deprecation")
    public boolean shouldOverrideUrlLoading(WebView v, String url) {
        if (url.startsWith(MainActivity.SITE)) return false;
        a.openOutside(url);
        return true;
    }
}
