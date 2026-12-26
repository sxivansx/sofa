package life.shivansh.tvremote;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.DatagramPacket;
import java.net.DatagramSocket;
import java.net.HttpURLConnection;
import java.net.Inet4Address;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.net.NetworkInterface;
import java.net.Socket;
import java.net.SocketTimeoutException;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.Collections;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicReference;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/** Finding the TV on the Wi-Fi and pairing with it. Everything here blocks. */
final class Tv {
    private static final Pattern PLACE = Pattern.compile("(?im)^LOCATION:\\s*(http://[0-9.]+:[0-9]+)/");

    private static final int PORT = 4040;

    private Tv() {}

    /** The address of a TV, or null after a few seconds. */
    static String find() {
        String tv = ask();
        return tv != null ? tv : tryAll();
    }

    /** Many routers don't pass the question on, so knock on every door instead. */
    private static String tryAll() {
        AtomicReference<String> found = new AtomicReference<>();
        ExecutorService many = Executors.newFixedThreadPool(48);
        try {
            for (NetworkInterface n : Collections.list(NetworkInterface.getNetworkInterfaces())) {
                if (!n.isUp() || n.isLoopback() || n.isPointToPoint() || !n.supportsMulticast()) continue;
                for (InetAddress me : Collections.list(n.getInetAddresses())) {
                    if (!(me instanceof Inet4Address) || !me.isSiteLocalAddress()) continue;
                    String mine = me.getHostAddress();
                    String net = mine.substring(0, mine.lastIndexOf('.') + 1);
                    for (int i = 1; i < 255; i++) {
                        String host = net + i;
                        if (!host.equals(mine)) many.execute(() -> { if (found.get() == null && isTv(host)) found.set("http://" + host + ":" + PORT); });
                    }
                }
            }
            many.shutdown();
            for (int i = 0; i < 80 && found.get() == null; i++) if (many.awaitTermination(100, TimeUnit.MILLISECONDS)) break;
        } catch (IOException e) {
            // No Wi-Fi yet.
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        } finally {
            many.shutdownNow();
        }
        return found.get();
    }

    private static boolean isTv(String host) {
        try (Socket s = new Socket()) {
            s.connect(new InetSocketAddress(host, PORT), 700);
            s.setSoTimeout(1500);
            s.getOutputStream().write(("GET /hello HTTP/1.0\r\nHost: " + host + "\r\n\r\n").getBytes(StandardCharsets.US_ASCII));
            byte[] b = new byte[1024];
            int n = 0;
            for (int r; n < b.length && (r = s.getInputStream().read(b, n, b.length - n)) > 0; ) n += r;
            return new String(b, 0, n, StandardCharsets.US_ASCII).endsWith("\r\n\r\nsofa-tv");
        } catch (IOException e) {
            return false;
        }
    }

    private static String ask() {
        byte[] ask = ("M-SEARCH * HTTP/1.1\r\nHOST: 239.255.255.250:1900\r\nMAN: \"ssdp:discover\"\r\nMX: 1\r\n"
                + "ST: urn:dial-multiscreen-org:service:dial:1\r\n\r\n").getBytes(StandardCharsets.US_ASCII);
        try (DatagramSocket s = new DatagramSocket()) {
            InetAddress all = InetAddress.getByName("239.255.255.250");
            s.setSoTimeout(700);
            for (int i = 0; i < 2; i++) {
                s.send(new DatagramPacket(ask, ask.length, all, 1900));
                long until = System.currentTimeMillis() + 700;
                while (System.currentTimeMillis() < until) {
                    DatagramPacket p = new DatagramPacket(new byte[2048], 2048);
                    try {
                        s.receive(p);
                    } catch (SocketTimeoutException e) {
                        break;
                    }
                    String t = new String(p.getData(), 0, p.getLength(), StandardCharsets.UTF_8);
                    Matcher m = PLACE.matcher(t);
                    // Other TVs answer too.
                    if (t.contains("Sofa/") && m.find()) return m.group(1);
                }
            }
        } catch (IOException e) {
            // No Wi-Fi yet. The caller asks again.
        }
        return null;
    }

    /** Sends the digits, or nothing to have the TV show some. Returns the answer, or null if it said no. */
    static String pair(String tv, String digits) throws IOException {
        HttpURLConnection c = (HttpURLConnection) new URL(tv + "/pair").openConnection();
        try {
            c.setConnectTimeout(4000);
            c.setReadTimeout(4000);
            c.setRequestMethod("POST");
            c.setRequestProperty("x-sofa", "app");
            c.setDoOutput(true);
            c.getOutputStream().write(digits.getBytes(StandardCharsets.US_ASCII));
            int code = c.getResponseCode();
            if (code == 204) return "";
            if (code != 200) return null;
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            try (InputStream in = c.getInputStream()) {
                byte[] b = new byte[256];
                for (int n; (n = in.read(b)) > 0 && out.size() < 1024; ) out.write(b, 0, n);
            }
            String token = out.toString("UTF-8");
            return token.matches("[0-9a-f]{32}") ? token : null;
        } finally {
            c.disconnect();
        }
    }
}
