# Jun-En Ding 個人網頁

純 HTML、CSS、JavaScript，不需要編譯。先用瀏覽器打開 `index.html` 就能預覽。

## 放上 GitHub Pages

1. 建立公開的 repository，名稱為 `你的帳號.github.io`。
2. **Add file → Upload files**，把這個資料夾**裡面**的所有檔案拖進去，按 **Commit changes**。
3. **Settings → Pages**，Source 選 **Deploy from a branch**，Branch 選 `main`、`/ (root)`，按 **Save**。
4. 幾分鐘後打開 `https://你的帳號.github.io`。

## 照片

所有照片都在 `media/photos/`，上傳到 GitHub 時要一起上傳。JMIR 那篇論文的 GIF 會讀取原網站的檔案，讀不到時顯示靜態圖。

想換成較高解析度的版本，可以在這個資料夾執行（選用）：

```bash
python3 fetch_photos.py
```

## 修改內容

都在 `content.js`。每個會議有自己的照片子網頁，網址是 `#` 加上會議的 `id`，例如 `#icml-2025`。會議的 `photos` 清單可以混用照片和影片：

```js
photos: ["103883_76412.jpeg", "media/icml-poster.mp4"]
```

影片或 iPhone 原況照片（先「儲存為影片」）轉成網頁用 MP4，需要 [ffmpeg](https://ffmpeg.org)：

```bash
ffmpeg -i input.mov -an -vf "scale=1280:-2" -c:v libx264 -crf 26 -pix_fmt yuv420p -movflags +faststart media/icml-poster.mp4
```

- `layout: "vertical"`：改成上下捲動。
- `slideSeconds`：每張照片停留秒數。
- 顏色：`style.css` 最上面的 `:root`。

字型 Instrument Sans 採 SIL Open Font License。
