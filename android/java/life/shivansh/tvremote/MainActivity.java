package life.shivansh.tvremote;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.text.Editable;
import android.text.InputFilter;
import android.text.InputType;
import android.text.TextWatcher;
import android.view.Gravity;
import android.view.KeyEvent;
import android.view.View;
import android.view.WindowInsets;
import android.view.inputmethod.InputMethodManager;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.EditText;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;
import java.io.IOException;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import org.json.JSONObject;

/**
 * The remote. The TV serves the remote itself, so the two always match. The app
 * finds the TV, pairs with it, and adds what a web page can't: volume buttons and
 * a place in the share menu.
 */
public final class MainActivity extends Activity {
    private static final int FILES = 1;

    private final Handler main = new Handler(Looper.getMainLooper());
    private final ExecutorService net = Executors.newSingleThreadExecutor();
    private SharedPreferences saved;
    private WebView web;
    private LinearLayout start;
    private TextView words;
    private EditText digits;
    private ValueCallback<Uri[]> files;
    private String tv;
    private String shared;
    private boolean ready;
    private boolean gone;
    private int search;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        saved = getSharedPreferences("tv", MODE_PRIVATE);
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(getColor(R.color.body));
        web = new WebView(this);
        root.addView(web);
        root.addView(startScreen());
        setContentView(root);
        fitBars(root);
        setUpWeb();
        if (state == null) take(getIntent());
        open();
    }

    @Override
    protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        take(i);
        play(0);
    }

    @Override
    protected void onDestroy() {
        gone = true;
        main.removeCallbacksAndMessages(null);
        net.shutdownNow();
        web.destroy();
        super.onDestroy();
    }

    // ---------- the screen before the remote ----------

    private View startScreen() {
        start = new LinearLayout(this);
        start.setOrientation(LinearLayout.VERTICAL);
        start.setGravity(Gravity.CENTER);
        start.setBackgroundColor(getColor(R.color.body));
        words = new TextView(this);
        words.setTextColor(Color.rgb(242, 243, 245));
        words.setTextSize(22);
        words.setGravity(Gravity.CENTER);
        start.addView(words);
        digits = new EditText(this);
        digits.setInputType(InputType.TYPE_CLASS_NUMBER);
        digits.setFilters(new InputFilter[] {new InputFilter.LengthFilter(4)});
        digits.setTextColor(Color.WHITE);
        digits.setTextSize(44);
        digits.setLetterSpacing(.3f);
        digits.setGravity(Gravity.CENTER);
        digits.setContentDescription("Code on the TV");
        digits.addTextChangedListener(new TextWatcher() {
            @Override public void beforeTextChanged(CharSequence s, int a, int b, int c) {}
            @Override public void onTextChanged(CharSequence s, int a, int b, int c) {}
            @Override public void afterTextChanged(Editable e) { if (e.length() == 4) finishPairing(e.toString()); }
        });
        LinearLayout.LayoutParams at = new LinearLayout.LayoutParams(dp(220), LinearLayout.LayoutParams.WRAP_CONTENT);
        at.topMargin = dp(20);
        start.addView(digits, at);
        return start;
    }

    private void say(String text, boolean type) {
        web.setVisibility(View.INVISIBLE);
        start.setVisibility(View.VISIBLE);
        words.setText(text);
        digits.setVisibility(type ? View.VISIBLE : View.INVISIBLE);
        InputMethodManager keys = (InputMethodManager) getSystemService(Context.INPUT_METHOD_SERVICE);
        if (type) {
            digits.setText("");
            digits.requestFocus();
            digits.postDelayed(() -> keys.showSoftInput(digits, 0), 200);
        } else {
            keys.hideSoftInputFromWindow(digits.getWindowToken(), 0);
        }
    }

    // ---------- finding and pairing ----------

    private void open() {
        tv = saved.getString("tv", null);
        if (tv == null || saved.getString("token", null) == null) look();
        else show();
    }

    private void show() {
        say("Connecting", false);
        ready = false;
        // Leaving first makes sure a new code after the # is read.
        web.loadUrl("about:blank");
        web.loadUrl(tv + "/#" + saved.getString("token", ""));
    }

    private void look() {
        int mine = ++search;
        say("Looking for your TV", false);
        net.execute(() -> {
            String found = null;
            while (found == null && !gone && mine == search) found = Tv.find();
            String at = found;
            main.post(() -> {
                if (gone || mine != search || at == null) return;
                tv = at;
                if (saved.getString("token", null) == null) askForCode();
                else {
                    saved.edit().putString("tv", at).apply();
                    show();
                }
            });
        });
    }

    private void askForCode() {
        net.execute(() -> {
            String r = null;
            try {
                r = Tv.pair(tv, "");
            } catch (IOException e) {
                main.post(this::look);
                return;
            }
            boolean ok = r != null;
            main.post(() -> {
                if (ok) say("Type the code on your TV", true);
                else {
                    say("Too many tries. Wait a minute", false);
                    main.postDelayed(this::askForCode, 15000);
                }
            });
        });
    }

    private void finishPairing(String code) {
        net.execute(() -> {
            String token = null;
            try {
                token = Tv.pair(tv, code);
            } catch (IOException e) {
                // Treated as a wrong code, which asks for another.
            }
            String got = token;
            main.post(() -> {
                if (gone) return;
                if (got == null || got.isEmpty()) {
                    askForCode();
                    return;
                }
                saved.edit().putString("tv", tv).putString("token", got).apply();
                show();
            });
        });
    }

    // ---------- the remote ----------

    private void setUpWeb() {
        web.setBackgroundColor(getColor(R.color.body));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setUserAgentString(s.getUserAgentString() + " SofaApp/1");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if ("sofa-app".equals(u.getScheme())) {
                    // The TV has a new code, so this phone has to pair again.
                    saved.edit().remove("token").apply();
                    look();
                    return true;
                }
                if (tv != null && u.toString().startsWith(tv + "/")) return false;
                if ("https".equals(u.getScheme())) {
                    try {
                        startActivity(new Intent(Intent.ACTION_VIEW, u));
                    } catch (ActivityNotFoundException e) {
                        // No browser to show it in.
                    }
                }
                return true;
            }

            @Override
            public void onPageFinished(WebView v, String url) {
                if (tv == null || !url.startsWith(tv) || !"Connecting".contentEquals(words.getText())) return;
                ready = true;
                start.setVisibility(View.GONE);
                web.setVisibility(View.VISIBLE);
                play(0);
            }

            @Override
            public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
                // The TV is off or has a new address. Looking covers both.
                if (r.isForMainFrame()) look();
            }
        });
        web.addJavascriptInterface(new Object() {
            // Only the TV's own page is ever shown here, and this is all that it can ask for.
            @android.webkit.JavascriptInterface
            public void keyboard() {
                web.postDelayed(() -> {
                    InputMethodManager keys = (InputMethodManager) getSystemService(Context.INPUT_METHOD_SERVICE);
                    web.requestFocus();
                    keys.showSoftInput(web, 0);
                }, 80);
            }
        }, "SofaPhone");
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> to, FileChooserParams p) {
                if (files != null) files.onReceiveValue(null);
                files = to;
                Intent i = new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*");
                i.putExtra(Intent.EXTRA_MIME_TYPES, new String[] {"image/*", "video/*", "audio/*"});
                i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, p.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE);
                try {
                    startActivityForResult(i, FILES);
                } catch (ActivityNotFoundException e) {
                    files = null;
                    return false;
                }
                return true;
            }
        });
    }

    @Override
    protected void onActivityResult(int what, int result, Intent data) {
        super.onActivityResult(what, result, data);
        if (what != FILES || files == null) return;
        Uri[] all = null;
        if (result == RESULT_OK && data != null) {
            ClipData c = data.getClipData();
            if (c != null) {
                all = new Uri[c.getItemCount()];
                for (int i = 0; i < all.length; i++) all[i] = c.getItemAt(i).getUri();
            } else if (data.getData() != null) {
                all = new Uri[] {data.getData()};
            }
        }
        files.onReceiveValue(all);
        files = null;
    }

    /** What another app shared: a link to play, or words to look for. */
    private void take(Intent i) {
        if (i == null || !Intent.ACTION_SEND.equals(i.getAction())) return;
        String t = i.getStringExtra(Intent.EXTRA_TEXT);
        if (t == null) return;
        for (String w : t.split("\\s+")) if (w.startsWith("https://") || w.startsWith("http://")) t = w;
        shared = t;
    }

    /** The page connects a moment after it loads, so keep trying for a little while. */
    private void play(int tries) {
        if (shared == null || !ready || tries > 40) return;
        String q = JSONObject.quote(shared);
        String type = shared.startsWith("http") ? "{t:'open_link',url:" + q + "}" : "{t:'search',q:" + q + "}";
        web.evaluateJavascript("typeof S !== 'undefined' && !!S && S.role === 'host' && ws.readyState === 1 && send(" + type + ")", r -> {
            if ("true".equals(r)) shared = null;
            else main.postDelayed(() -> play(tries + 1), 250);
        });
    }

    @Override
    public boolean dispatchKeyEvent(KeyEvent e) {
        int k = e.getKeyCode();
        if (ready && start.getVisibility() != View.VISIBLE && (k == KeyEvent.KEYCODE_VOLUME_UP || k == KeyEvent.KEYCODE_VOLUME_DOWN)) {
            if (e.getAction() == KeyEvent.ACTION_DOWN) {
                web.evaluateJavascript("send({t:'volume',v:'" + (k == KeyEvent.KEYCODE_VOLUME_UP ? "up" : "down") + "'}); 0", null);
            }
            return true;
        }
        return super.dispatchKeyEvent(e);
    }

    @Override
    public void onBackPressed() {
        if (!ready || start.getVisibility() == View.VISIBLE) {
            moveTaskToBack(true);
            return;
        }
        // Back closes a search, then a tab, then the app.
        String js = "(() => { const c = document.querySelector('#link .clear'); if (document.body.dataset.tab !== 'apps') { tab('apps'); return true; }"
                + " if (!c.hidden) { c.click(); document.activeElement.blur(); return true; } return false; })()";
        web.evaluateJavascript(js, r -> { if (!"true".equals(r)) moveTaskToBack(true); });
    }

    // ---------- odds and ends ----------

    private void fitBars(View root) {
        if (Build.VERSION.SDK_INT < 30) {
            root.setFitsSystemWindows(true);
            return;
        }
        getWindow().setDecorFitsSystemWindows(false);
        root.setOnApplyWindowInsetsListener((v, in) -> {
            Insets i = in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
            v.setPadding(i.left, i.top, i.right, i.bottom);
            return WindowInsets.CONSUMED;
        });
    }

    private int dp(int n) {
        return Math.round(n * getResources().getDisplayMetrics().density);
    }
}
