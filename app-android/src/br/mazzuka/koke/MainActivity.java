package br.mazzuka.koke;

import android.app.Activity;
import android.graphics.Color;
import android.os.Bundle;
import android.view.KeyEvent;
import android.view.View;
import android.view.WindowManager;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

// Mazzukokê: abre a tela de cantar do karaokê em tela cheia, sem navegador.
// Tudo o que muda no site aparece aqui sozinho. A fila é organizada pelo celular.
public class MainActivity extends Activity {
    static final String URL = "https://mazzukaraoke.vercel.app/tv/?app=1";
    WebView web;
    long lastBack = 0;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON | WindowManager.LayoutParams.FLAG_FULLSCREEN);
        web = new WebView(this);
        web.setBackgroundColor(Color.BLACK);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setLoadWithOverviewMode(true);
        s.setUseWideViewPort(true);
        s.setUserAgentString(s.getUserAgentString() + " MazzukokeApp/1.0");
        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new MzClient());
        web.setFocusable(true);
        web.setFocusableInTouchMode(true);
        setContentView(web);
        hideBars();
        if (b != null) web.restoreState(b); else web.loadUrl(URL);
        web.requestFocus();
    }

    void hideBars() {
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
            | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_LAYOUT_STABLE);
    }

    void js(String code) { web.evaluateJavascript(code, null); }

    @Override
    public boolean dispatchKeyEvent(KeyEvent e) {
        if (e.getAction() == KeyEvent.ACTION_DOWN) {
            switch (e.getKeyCode()) {
                case KeyEvent.KEYCODE_CHANNEL_UP: js("window.mzKey&&mzKey('ArrowRight')"); return true;
                case KeyEvent.KEYCODE_CHANNEL_DOWN: js("window.mzKey&&mzKey('ArrowLeft')"); return true;
                case KeyEvent.KEYCODE_MEDIA_PLAY_PAUSE: case KeyEvent.KEYCODE_MEDIA_PLAY: case KeyEvent.KEYCODE_MEDIA_PAUSE:
                    js("window.mzKey&&mzKey('Enter')"); return true;
                case KeyEvent.KEYCODE_MEDIA_FAST_FORWARD: case KeyEvent.KEYCODE_MEDIA_NEXT:
                    js("window.mzKey&&mzKey('ArrowRight')"); return true;
                case KeyEvent.KEYCODE_MEDIA_REWIND: case KeyEvent.KEYCODE_MEDIA_PREVIOUS:
                    js("window.mzKey&&mzKey('ArrowLeft')"); return true;
                case KeyEvent.KEYCODE_BACK:
                    web.evaluateJavascript("window.mzBack?mzBack():false", new BackCb(this));
                    return true;
            }
        }
        if (e.getKeyCode() == KeyEvent.KEYCODE_BACK) return true;
        return super.dispatchKeyEvent(e);
    }

    void backNotHandled() {
        long now = System.currentTimeMillis();
        if (now - lastBack < 2500) finish();
        else { lastBack = now; Toast.makeText(this, "Aperte Voltar de novo para sair do Mazzukokê", Toast.LENGTH_SHORT).show(); }
    }

    @Override protected void onSaveInstanceState(Bundle b) { super.onSaveInstanceState(b); web.saveState(b); }
    @Override protected void onResume() { super.onResume(); hideBars(); web.onResume(); }
    @Override protected void onPause() { web.onPause(); super.onPause(); }
    @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) hideBars(); }
}

class MzClient extends WebViewClient {
    // versão antiga do método: funciona em todos os Androids (o novo chama este por padrão)
    @Override
    @SuppressWarnings("deprecation")
    public boolean shouldOverrideUrlLoading(WebView v, String url) {
        return !url.startsWith("https://mazzukaraoke.vercel.app");
    }
}

class BackCb implements android.webkit.ValueCallback<String> {
    final MainActivity a;
    BackCb(MainActivity a) { this.a = a; }
    @Override public void onReceiveValue(String v) { if (!"true".equals(v)) a.backNotHandled(); }
}
