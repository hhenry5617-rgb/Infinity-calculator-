package com.hhenry.infinitycalculator;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.os.SystemClock;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;

public class MainActivity extends Activity {
    private WebView web;
    private ValueCallback<Uri[]> pick;
    private View splash;
    private long started;
    private static final long SPLASH_MIN_MS = 1200;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setSupportZoom(true);
        s.setBuiltInZoomControls(true);
        s.setDisplayZoomControls(false);
        s.setTextZoom(100);
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                return true; // the app never leaves its own page
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                long wait = SPLASH_MIN_MS - (SystemClock.uptimeMillis() - started);
                view.postDelayed(new Runnable() {
                    public void run() { hideSplash(); }
                }, Math.max(0, wait));
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (pick != null) pick.onReceiveValue(null);
                pick = callback;
                Intent intent = new Intent(Intent.ACTION_GET_CONTENT);
                intent.addCategory(Intent.CATEGORY_OPENABLE);
                intent.setType("*/*");
                try {
                    startActivityForResult(intent, 1);
                } catch (Exception e) {
                    pick = null;
                    return false;
                }
                return true;
            }
        });
        started = SystemClock.uptimeMillis();
        FrameLayout root = new FrameLayout(this);
        root.addView(web, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        splash = makeSplash();
        root.addView(splash, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        setContentView(root);
        // never leave the splash screen up, even if the page does not report that it has loaded
        web.postDelayed(new Runnable() {
            public void run() { hideSplash(); }
        }, 8000);
        // a fixed https base address gives the page its own storage and lets its background worker run; nothing is fetched
        web.loadDataWithBaseURL("https://infinity.calculator/", page(), "text/html", "utf-8", null);
    }

    private int dp(int v) {
        return Math.round(TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, v, getResources().getDisplayMetrics()));
    }

    private View makeSplash() {
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setGravity(Gravity.CENTER);
        box.setBackgroundColor(getResources().getColor(R.color.splash));
        box.setClickable(true); // taps do not reach the page underneath while it loads

        ImageView icon = new ImageView(this);
        icon.setImageResource(R.drawable.icon);
        box.addView(icon, new LinearLayout.LayoutParams(dp(112), dp(112)));

        box.addView(label("Infinity Calculator", 26, 0xFFFFFFFF, 20));
        box.addView(label("Works fully offline", 14, 0xFF9AA7B2, 8));
        return box;
    }

    private TextView label(String text, int size, int colour, int top) {
        TextView t = new TextView(this);
        t.setText(text);
        t.setTextSize(size);
        t.setTextColor(colour);
        t.setGravity(Gravity.CENTER);
        t.setPadding(dp(16), dp(top), dp(16), 0);
        return t;
    }

    private void hideSplash() {
        if (splash == null) return;
        final View v = splash;
        splash = null;
        v.animate().alpha(0f).setDuration(250).withEndAction(new Runnable() {
            public void run() { ((ViewGroup) v.getParent()).removeView(v); }
        });
    }

    private String page() {
        try {
            InputStream in = getAssets().open("index.html");
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            byte[] buf = new byte[65536];
            int n;
            while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
            in.close();
            return out.toString("UTF-8");
        } catch (Exception e) {
            return "<p>Could not load the calculator.</p>";
        }
    }

    @Override
    protected void onActivityResult(int request, int result, Intent data) {
        if (request == 1 && pick != null) {
            pick.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(result, data));
            pick = null;
        }
    }
}
