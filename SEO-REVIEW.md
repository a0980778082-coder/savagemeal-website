# 官網 SEO / AI 搜尋改善（待核准發布）

- 五頁內部連結統一為 sitemap 的目錄網址；保留原 canonical、robots.txt、sitemap.xml。
- 菜單靜態 HTML 由 config.js 的 SAVAGE_FALLBACK.menu 上架資料產生（29 筆，含餐盒、加購及飲料），保留原 script.js 更新機制。更新備援菜單時須同步更新 menu/index.html 的靜態快照；若啟用遠端 API，應建立同步產生流程，避免價格落差。價格及供應以最新公告為準。
- 子頁新增 BreadcrumbList，菜單新增 Menu，企業 FAQ 新增約 50 份詢價情境，未承諾最低份數或運費。
- GitHub Pages 不支援通用 _redirects 檔的伺服器端 301。若 DNS 代理確為 Cloudflare，可在核准發布後設定僅限 www.savagemeal.tw 與 savagemeal.tw 的 301（保留 query），將 /index.html、/menu/index.html、/business/index.html、/franchise/index.html、/about/index.html 指向各目錄；非 www 指向 www。不要影響 pos 或其他子網域。若無代理，保留 canonical 與統一內部連結即可；不使用 JS 假裝 301。
- 發布前：測試五頁 HTTP 200、每頁唯一 canonical、sitemap/robots 200、JSON-LD 語法、停用 JS 菜單可見、JS 更新仍正常、手機導航、LINE 與客服連結。測試環境勿提交索引。
- 發布後：檢查舊網址 301 或 canonical；在 Search Console 取得實際替代頁面清單並核對 Google 選取 canonical；只對應收錄的標準網址請求索引。另核對 Google 商家檔案地址、電話、營業時間與官網一致。追蹤曝光、點擊與企業訂單詢問。不可保證排名或 AI 推薦。
- 本分支不得直接合併或發布，等待業主核准。