const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');
const sharp = require('sharp');

const HTML_CONTENT = `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; }
  
  body {
    width: 1200px;
    height: 750px;
    background: radial-gradient(120% 120% at 50% 10%, #ffffff 0%, #f4f0fa 60%, #e8dff5 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    position: relative;
  }

  .grid-bg {
    position: absolute;
    inset: 0;
    background-image: 
      linear-gradient(to right, rgba(94, 23, 235, 0.04) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(94, 23, 235, 0.04) 1px, transparent 1px);
    background-size: 32px 32px;
  }

  .glow-orb {
    position: absolute;
    width: 500px;
    height: 500px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(114, 87, 217, 0.25) 0%, rgba(94, 23, 235, 0) 70%);
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    pointer-events: none;
  }

  .container {
    position: relative;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 70px;
    width: 100%;
    padding: 0 60px;
  }

  .side-info {
    flex: 1;
    max-width: 480px;
    display: flex;
    flex-direction: column;
    gap: 18px;
  }

  .badge-tag {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 7px 16px;
    background: #111113;
    color: #ffffff;
    border-radius: 20px;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.5px;
    width: fit-content;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }

  .app-title {
    font-size: 42px;
    font-weight: 900;
    color: #111113;
    line-height: 1.15;
    letter-spacing: -1px;
  }

  .app-title span {
    background: linear-gradient(135deg, #5e17eb 0%, #7257d9 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .app-tagline {
    font-size: 16px;
    line-height: 1.55;
    color: #52525b;
    font-weight: 500;
  }

  .feature-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 6px;
  }

  .feature-pill {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 14px;
    background: #ffffff;
    border: 1.5px solid #e4e4e7;
    border-radius: 12px;
    font-size: 13px;
    font-weight: 700;
    color: #18181b;
    box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  }

  .feature-pill-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #5e17eb;
  }

  .phone-mockup {
    width: 320px;
    height: 640px;
    background: #09090b;
    border-radius: 46px;
    padding: 10px;
    box-shadow: 
      0 0 0 2px #27272a,
      0 0 0 5px #09090b,
      0 24px 60px rgba(17, 17, 19, 0.35),
      0 12px 24px rgba(94, 23, 235, 0.18);
    position: relative;
    flex-shrink: 0;
  }

  .phone-screen {
    width: 100%;
    height: 100%;
    background: #111113;
    border-radius: 38px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    position: relative;
    color: #ffffff;
  }

  .status-bar {
    height: 34px;
    padding: 0 22px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 11px;
    font-weight: 600;
    color: #a1a1aa;
    position: relative;
    z-index: 10;
  }

  .punch-hole {
    position: absolute;
    left: 50%;
    top: 9px;
    transform: translateX(-50%);
    width: 13px;
    height: 13px;
    background: #000000;
    border: 1.5px solid #18181b;
    border-radius: 50%;
  }

  .app-header {
    padding: 8px 18px 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .user-greeting h4 {
    font-size: 17px;
    font-weight: 800;
    color: #ffffff;
    letter-spacing: -0.3px;
  }

  .user-greeting p {
    font-size: 11px;
    color: #71717a;
    font-weight: 600;
  }

  .user-avatar {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background: linear-gradient(135deg, #7257d9, #5e17eb);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: 800;
    color: #ffffff;
    box-shadow: 0 2px 8px rgba(114, 87, 217, 0.4);
  }

  .search-box {
    margin: 0 16px 14px;
    background: #18181b;
    border: 1px solid #27272a;
    border-radius: 14px;
    padding: 9px 12px;
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 11px;
    color: #71717a;
  }

  .stats-row {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 6px;
    padding: 0 16px 14px;
  }

  .stat-card {
    background: #18181b;
    border: 1px solid #27272a;
    border-radius: 12px;
    padding: 8px 4px;
    text-align: center;
  }

  .stat-num {
    font-size: 14px;
    font-weight: 800;
    color: #ffffff;
  }

  .stat-label {
    font-size: 9px;
    font-weight: 600;
    color: #a1a1aa;
    margin-top: 2px;
  }

  .job-list {
    flex: 1;
    padding: 0 16px;
    display: flex;
    flex-direction: column;
    gap: 9px;
    overflow: hidden;
  }

  .job-card {
    background: #18181b;
    border: 1px solid #27272a;
    border-radius: 16px;
    padding: 11px 12px;
    display: flex;
    flex-direction: column;
    gap: 7px;
  }

  .job-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
  }

  .company-info h5 {
    font-size: 13px;
    font-weight: 700;
    color: #ffffff;
  }

  .company-info p {
    font-size: 10px;
    color: #a1a1aa;
    font-weight: 500;
  }

  .status-badge {
    padding: 3px 8px;
    border-radius: 8px;
    font-size: 9px;
    font-weight: 700;
  }

  .badge-purple { background: rgba(114, 87, 217, 0.2); color: #a78bfa; border: 1px solid rgba(114, 87, 217, 0.4); }
  .badge-green { background: rgba(16, 185, 129, 0.2); color: #6ee7b7; border: 1px solid rgba(16, 185, 129, 0.4); }
  .badge-orange { background: rgba(249, 115, 22, 0.2); color: #fdba74; border: 1px solid rgba(249, 115, 22, 0.4); }

  .job-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 10px;
    color: #71717a;
    font-weight: 600;
  }

  .salary-text {
    color: #38bdf8;
    font-weight: 700;
  }

  .bottom-nav {
    height: 52px;
    background: #141416;
    border-top: 1px solid #27272a;
    display: flex;
    align-items: center;
    justify-content: space-around;
    padding-bottom: 4px;
  }

  .nav-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3px;
    font-size: 9px;
    font-weight: 700;
    color: #71717a;
  }

  .nav-item.active {
    color: #a78bfa;
  }

  .nav-dot {
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: #a78bfa;
  }
</style>
</head>
<body>
  <div class="grid-bg"></div>
  <div class="glow-orb"></div>

  <div class="container">
    <div class="side-info">
      <div class="badge-tag">
        <span>MOBILE APP</span> • <span>v2.22.0</span>
      </div>
      <h1 class="app-title">Ngelamar App <span>Career CRM</span></h1>
      <p class="app-tagline">
        Aplikasi Pelacak Lamaran Kerja & Personal Career CRM Modern dengan Cloud Backup Akun Google, OCR Loker On-Device, dan Database Offline Cepat.
      </p>

      <div class="feature-pills">
        <div class="feature-pill"><div class="feature-pill-dot"></div> Google Cloud Backup</div>
        <div class="feature-pill"><div class="feature-pill-dot"></div> OCR Scan Poster Loker</div>
        <div class="feature-pill"><div class="feature-pill-dot"></div> Evaluator Gaji UMR Kota</div>
        <div class="feature-pill"><div class="feature-pill-dot"></div> 100% Offline Database</div>
      </div>
    </div>

    <div class="phone-mockup">
      <div class="phone-screen">
        <div class="status-bar">
          <span>09:41</span>
          <div class="punch-hole"></div>
          <span>5G • 100%</span>
        </div>

        <div class="app-header">
          <div class="user-greeting">
            <h4>Halo, Rozaqi</h4>
            <p>12 Lamaran Terpantau</p>
          </div>
          <div class="user-avatar">RF</div>
        </div>

        <div class="search-box">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <span>Cari posisi, perusahaan, status...</span>
        </div>

        <div class="stats-row">
          <div class="stat-card"><div class="stat-num">5</div><div class="stat-label">Dikirim</div></div>
          <div class="stat-card"><div class="stat-num">3</div><div class="stat-label">Interview</div></div>
          <div class="stat-card"><div class="stat-num">2</div><div class="stat-label">Offering</div></div>
          <div class="stat-card"><div class="stat-num">2</div><div class="stat-label">Tes Skill</div></div>
        </div>

        <div class="job-list">
          <div class="job-card">
            <div class="job-top">
              <div class="company-info">
                <h5>Flutter Developer</h5>
                <p>Nusa Tech • Jakarta</p>
              </div>
              <span class="status-badge badge-purple">Interview HR</span>
            </div>
            <div class="job-meta">
              <span class="salary-text">Rp 8–11 jt / bln</span>
              <span>Hybrid • 1 hari lalu</span>
            </div>
          </div>

          <div class="job-card">
            <div class="job-top">
              <div class="company-info">
                <h5>UI/UX Designer</h5>
                <p>Karsa Labs • Bandung</p>
              </div>
              <span class="status-badge badge-green">Offering</span>
            </div>
            <div class="job-meta">
              <span class="salary-text">Rp 7–10 jt / bln</span>
              <span>WFO • 2 hari lalu</span>
            </div>
          </div>

          <div class="job-card">
            <div class="job-top">
              <div class="company-info">
                <h5>Data Analyst</h5>
                <p>Bumi Data • Remote</p>
              </div>
              <span class="status-badge badge-orange">Tes / Psikotes</span>
            </div>
            <div class="job-meta">
              <span class="salary-text">Rp 7–9 jt / bln</span>
              <span>WFH • 3 hari lalu</span>
            </div>
          </div>
        </div>

        <div class="bottom-nav">
          <div class="nav-item active">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6h-6v6H4a1 1 0 01-1-1v-9.5z"/></svg>
            <span>Beranda</span>
            <div class="nav-dot"></div>
          </div>
          <div class="nav-item">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/></svg>
            <span>Lowongan</span>
          </div>
          <div class="nav-item">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>
            <span>Kabar</span>
          </div>
          <div class="nav-item">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            <span>Profil</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>
`;

async function main() {
  console.log('Generating high-res Android Mockup for Ngelamar App v2.22.0...');

  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 750, deviceScaleFactor: 2 });
  await page.setContent(HTML_CONTENT, { waitUntil: 'networkidle0' });

  const tempPng = path.join(__dirname, '..', 'public', 'portfolio', 'ngelamar-app-raw.png');
  await page.screenshot({ path: tempPng, type: 'png' });
  await browser.close();

  console.log('Rendering 1200x750 showcase image...');
  const finalPng = path.join(__dirname, '..', 'public', 'portfolio', 'ngelamar-app.png');
  const finalWebp = path.join(__dirname, '..', 'public', 'portfolio', 'ngelamar-app.webp');
  const previewPng = path.join(__dirname, '..', 'public', 'ngelamar-preview.png');

  await sharp(tempPng)
    .resize(1200, 750, { fit: 'cover' })
    .png({ quality: 95 })
    .toFile(finalPng);

  await sharp(tempPng)
    .resize(1200, 750, { fit: 'cover' })
    .webp({ quality: 90 })
    .toFile(finalWebp);

  await sharp(tempPng)
    .resize(1200, 750, { fit: 'cover' })
    .png({ quality: 95 })
    .toFile(previewPng);

  const distPortfolio = path.join(__dirname, '..', 'dist', 'portfolio');
  if (fs.existsSync(distPortfolio)) {
    fs.copyFileSync(finalPng, path.join(distPortfolio, 'ngelamar-app.png'));
    fs.copyFileSync(finalWebp, path.join(distPortfolio, 'ngelamar-app.webp'));
  }
  const distPreview = path.join(__dirname, '..', 'dist', 'ngelamar-preview.png');
  if (fs.existsSync(path.dirname(distPreview))) {
    fs.copyFileSync(previewPng, distPreview);
  }

  if (fs.existsSync(tempPng)) {
    fs.unlinkSync(tempPng);
  }

  console.log('Android Phone Mockup generated successfully!');
}

main().catch(err => {
  console.error('Error generating mockup:', err);
  process.exit(1);
});
