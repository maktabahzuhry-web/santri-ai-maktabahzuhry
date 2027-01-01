/* =========================================================
   ANTARMUKA RIBBON EDITOR 3D (BERANDA, KALIGRAFI & ICON)
========================================================= */
function buatHtmlRibbonEditorKitab(daftar, index, nomor) {
  return `
    <style>
      #isiHalamanArab, #isiHalamanArab .mz-paragraf-kitab, #isiHalamanArab p {
        font-family: 'Amiri', 'Traditional Arabic', serif;
        font-size: 23px;
        line-height: 2.2;
      }
      #isiHalamanArab .mz-catatan-kitab, #isiHalamanArab .mz-catatan-kitab p, #isiHalamanArab .mz-catatan-kitab * {
        font-family: 'Amiri', 'Traditional Arabic', serif !important;
        font-size: 15px !important;
        line-height: 1.7 !important;
      }
      #navigasiHalaman {
        overflow-anchor: none !important;
        display: flex !important;
        flex-direction: column !important;
        gap: 12px !important;
        margin-top: 16px !important;
      }
      .mz-page-nav-bar {
        display: grid;
        grid-template-columns: 1fr auto auto auto 1fr;
        align-items: center;
        gap: 6px;
        width: 100%;
      }
      .mz-page-indicator {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 44px;
        padding: 0 12px;
        border-radius: 12px;
        border: 1px solid rgba(228, 199, 134, 0.38);
        background: rgba(3, 24, 18, 0.85);
        color: #e4c786;
        font-family: 'Cinzel', serif;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.8px;
        text-align: center;
        white-space: nowrap;
      }
      .mz-btn-nav-page {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
        height: 44px;
        padding: 0 10px;
        border-radius: 12px;
        border: 1px solid rgba(228, 199, 134, 0.48);
        background: linear-gradient(145deg, #165944, #082e22 65%, #041d15);
        color: #f3dfb0;
        font-family: 'Plus Jakarta Sans', sans-serif;
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
        box-shadow: 0 4px 0 #02130e, 0 8px 16px rgba(0, 0, 0, 0.35), inset 0 1px 1px rgba(255, 242, 204, 0.22);
        transition: all 0.18s ease;
      }
      .mz-btn-nav-page:active:not(:disabled) {
        transform: translateY(2px);
        box-shadow: 0 2px 0 #02130e;
      }
      .mz-btn-nav-page:disabled {
        opacity: 0.4;
        cursor: not-allowed;
        box-shadow: none;
      }
      .mz-btn-history {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 44px;
        height: 44px;
        padding: 0;
        border-radius: 12px;
        border: 1px solid rgba(228, 199, 134, 0.48);
        background: linear-gradient(145deg, #19634c, #0a3427 65%, #052118);
        color: #f6e6be;
        cursor: pointer;
        box-shadow: 0 4px 0 #02130e, 0 7px 14px rgba(0, 0, 0, 0.32), inset 0 1px 1px rgba(255, 244, 212, 0.22);
        transition: all 0.18s ease;
      }
      .mz-btn-history:active {
        transform: translateY(2px);
        box-shadow: 0 2px 0 #02130e;
      }
      .mz-ribbon-box {
        width: 100%;
        box-sizing: border-box;
        padding: 16px;
        border-radius: 18px;
        border: 1px solid rgba(228, 199, 134, 0.52);
        background: linear-gradient(145deg, rgba(18, 72, 55, 0.97), rgba(5, 35, 26, 0.99) 58%, rgba(2, 18, 13, 1));
        box-shadow: 0 9px 0 rgba(1, 17, 12, 0.95), 0 18px 34px rgba(0, 0, 0, 0.48), inset 0 1px 2px rgba(255, 245, 214, 0.28);
        color: #f5e8c8;
      }
      .mz-ribbon-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 10px;
      }
      .mz-ribbon-brand {
        display: flex;
        align-items: center;
        gap: 9px;
        font-family: 'Cinzel', serif;
        font-size: 14px;
        font-weight: 700;
        letter-spacing: 1.6px;
        color: #e4c786;
      }
      .mz-ribbon-controls {
        display: flex;
        align-items: center;
        gap: 10px;
        flex-wrap: wrap;
      }
      .mz-menu-bar {
        display: none;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        align-items: stretch;
        gap: 10px;
        width: 100%;
        margin-top: 15px;
        padding-top: 14px;
        border-top: 1px solid rgba(228, 199, 134, 0.28);
      }
      .mz-menu-tab {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 9px;
        width: 100%;
        height: 46px;
        margin: 0;
        padding: 0 14px;
        box-sizing: border-box;
        border-radius: 13px;
        border: 1px solid rgba(228, 199, 134, 0.48);
        background: linear-gradient(145deg, #165944, #082e22 65%, #041d15);
        color: #f3dfb0;
        font-family: 'Cinzel', serif;
        font-size: 13px;
        font-weight: 700;
        letter-spacing: 1.5px;
        cursor: pointer;
        box-shadow: 0 5px 0 #02130e, 0 10px 18px rgba(0, 0, 0, 0.35), inset 0 1px 1px rgba(255, 242, 204, 0.24);
        transition: all 0.2s ease;
      }
      .mz-menu-tab.active {
        background: linear-gradient(135deg, #fff0c4 0%, #e4c786 35%, #b68c46 75%, #f2d99b 100%);
        color: #09241b;
        border-color: #fff5d6;
        box-shadow: 0 5px 0 #5c441c, 0 10px 20px rgba(228, 199, 134, 0.25), inset 0 1px 2px rgba(255, 255, 255, 0.75);
      }
      .mz-menu-content {
        display: none;
        margin-top: 14px;
        padding: 14px;
        border-radius: 14px;
        border: 1px solid rgba(228, 199, 134, 0.3);
        background: rgba(2, 20, 15, 0.72);
        box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.35);
      }
      .mz-menu-content.open {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .mz-grid-justify {
        display: grid;
        gap: 8px;
        width: 100%;
        align-items: center;
      }
      .mz-grid-beranda-1 { grid-template-columns: 2.2fr 1fr 1fr 1fr 1fr 1fr; }
      .mz-grid-beranda-2 { grid-template-columns: repeat(7, minmax(0, 1fr)); }
      .mz-grid-sisipkan-main { grid-template-columns: repeat(5, minmax(0, 1fr)); }
      .mz-grid-cols-5 { grid-template-columns: repeat(5, minmax(0, 1fr)); }
      .mz-grid-cols-6 { grid-template-columns: repeat(6, minmax(0, 1fr)); }
      .mz-tool-caption {
        width: 100%;
        font-family: 'Cinzel', serif;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 1.3px;
        color: #e4c786;
        margin-bottom: -4px;
      }
      .mz-btn-3d-gold {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        width: 100%;
        min-width: 0;
        height: 44px;
        padding: 0 8px;
        box-sizing: border-box;
        border-radius: 12px;
        border: 1px solid #f7e3ab;
        background: linear-gradient(135deg, #f5dfa3 0%, #d4af63 52%, #a6803a 100%);
        color: #0a241b;
        font-family: 'Plus Jakarta Sans', sans-serif;
        font-size: 11px;
        font-weight: 700;
        cursor: pointer;
        box-shadow: 0 4px 0 #59411a, 0 8px 16px rgba(0, 0, 0, 0.35), inset 0 1px 2px rgba(255, 255, 255, 0.65);
      }
      .mz-btn-3d-emerald {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
        width: 100%;
        min-width: 0;
        height: 44px;
        padding: 0 6px;
        box-sizing: border-box;
        border-radius: 12px;
        border: 1px solid rgba(228, 199, 134, 0.45);
        background: linear-gradient(145deg, #19634c, #0a3427 65%, #052118);
        color: #f6e6be;
        font-family: 'Plus Jakarta Sans', sans-serif;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        box-shadow: 0 4px 0 #02140e, 0 7px 14px rgba(0, 0, 0, 0.32), inset 0 1px 1px rgba(255, 244, 212, 0.22);
      }
      .mz-btn-3d-emerald:active, .mz-btn-3d-gold:active {
        transform: translateY(2px);
      }
      .mz-btn-caligraphy {
        font-family: 'Amiri', 'Traditional Arabic', serif;
        font-size: 21px;
        line-height: 1;
        padding: 0;
      }
      .mz-select-3d, .mz-input-3d {
        width: 100%;
        min-width: 0;
        height: 44px;
        padding: 0 6px;
        box-sizing: border-box;
        border-radius: 12px;
        border: 1px solid rgba(228, 199, 134, 0.45);
        background: linear-gradient(145deg, #0d3b2d, #062119);
        color: #f7ebd0;
        font-size: 12px;
        font-weight: 700;
        box-shadow: inset 0 2px 5px rgba(0, 0, 0, 0.35);
        outline: none;
      }
      .mz-input-3d { text-align: center; }
      .mz-color-3d {
        width: 100%;
        min-width: 0;
        height: 44px;
        padding: 3px;
        box-sizing: border-box;
        border-radius: 12px;
        border: 1px solid rgba(228, 199, 134, 0.48);
        background: #08291f;
        box-shadow: 0 4px 0 #02140e;
        cursor: pointer;
      }
      .mz-svg {
        width: 19px;
        height: 19px;
        flex-shrink: 0;
        stroke: currentColor;
        fill: none;
        stroke-width: 2;
        stroke-linecap: round;
        stroke-linejoin: round;
      }
      @media (max-width: 480px) {
        .mz-btn-nav-page { font-size: 11px; padding: 0 6px; }
        .mz-page-indicator { font-size: 10px; padding: 0 8px; }
        .mz-btn-history { width: 40px; }
        .mz-grid-sisipkan-main { gap: 5px; }
        .mz-grid-sisipkan-main button { font-size: 10px; padding: 0 3px; gap: 3px; }
        .mz-grid-sisipkan-main .mz-svg { width: 15px; height: 15px; }
      }
    </style>


    <div class="mz-page-nav-bar">
      <button type="button" class="mz-btn-nav-page" ${index === 0 ? "disabled" : ""} onclick="pindahHalamanKitab(-1)">
        ← Sebelumnya
      </button>
      <button type="button" class="mz-btn-history" onmousedown="event.preventDefault()" onclick="undoEditorKitab()" title="Undo">
        <svg class="mz-svg" viewBox="0 0 24 24"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5v0a5.5 5.5 0 0 1-5.5 5.5H11"/></svg>
      </button>
      <div class="mz-page-indicator">
        HAL. ${nomor} / ${daftar[daftar.length - 1]}
      </div>
      <button type="button" class="mz-btn-history" onmousedown="event.preventDefault()" onclick="redoEditorKitab()" title="Redo">
        <svg class="mz-svg" viewBox="0 0 24 24"><path d="m15 14 5-5-5-5"/><path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5v0A5.5 5.5 0 0 0 9.5 20H13"/></svg>
      </button>
      <button type="button" class="mz-btn-nav-page" ${index === daftar.length - 1 ? "disabled" : ""} onclick="pindahHalamanKitab(1)">
        Berikutnya →
      </button>
    </div>


    <div class="mz-ribbon-box" id="toolbarBerandaKitab">
      <div class="mz-ribbon-header">
        <div class="mz-ribbon-brand">
          <svg class="mz-svg" viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
          <span>EDITOR KITAB</span>
        </div>
        <div class="mz-ribbon-controls">
          <button type="button" class="mz-btn-3d-gold" style="width:auto;padding:0 16px;" id="tombolEditorKitab" onclick="aktifkanEditorKitab()">
            ✎ Aktifkan Editor
          </button>
          <button type="button" class="mz-btn-3d-gold" id="tombolSimpanManualKitab" style="display:none;width:auto;padding:0 16px;" onclick="simpanDokumenKitabSekarang(true, true)">
            <svg class="mz-svg" viewBox="0 0 24 24"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
            Simpan
          </button>
          <button type="button" class="mz-btn-3d-emerald" id="tombolBagi9BarisKitab" style="display:none;width:auto;padding:0 14px;" onclick="mzBukaModalBagi9Baris()" title="Upload / Tempel Seluruh Teks &amp; Bagi Otomatis 9 Baris/Halaman">
            📄 Bagi 9 Baris
          </button>
          <button type="button" class="mz-btn-3d-emerald" id="tombolResetAsliKitab" style="display:none;width:auto;padding:0 14px;" onclick="pulihkanNaskahAsliKitab()">
            <svg class="mz-svg" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
            Naskah Asli
          </button>
        </div>
      </div>


      <div class="mz-menu-bar" id="mzMenuBarKitab">
        <button type="button" class="mz-menu-tab" id="tabBtnBeranda" onmousedown="event.preventDefault()" onclick="toggleMenuEditorKitab('beranda')">
          <svg class="mz-svg" viewBox="0 0 24 24"><path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/></svg>
          <span>BERANDA</span>
        </button>
        <button type="button" class="mz-menu-tab" id="tabBtnSisipkan" onmousedown="event.preventDefault()" onclick="toggleMenuEditorKitab('sisipkan')">
          <svg class="mz-svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
          <span>SISIPKAN</span>
        </button>
      </div>


      <div class="mz-menu-content" id="panelTabBeranda">
        <div class="mz-tool-caption">✦ HURUF &amp; GAYA TEKS (DEFAULT: AMIRI 23px)</div>
        <div class="mz-grid-justify mz-grid-beranda-1">
          <select id="fontKitab" class="mz-select-3d" title="Jenis Huruf" onpointerdown="simpanPosisiKursorKitab()" ontouchstart="simpanPosisiKursorKitab()" onmousedown="simpanPosisiKursorKitab()" onchange="terapkanFontKitabManual(this.value)">
            <option value="Amiri" selected>Amiri (Default)</option>
            <option value="Scheherazade New">Scheherazade</option>
            <option value="Traditional Arabic">Trad. Arabic</option>
            <option value="Aref Ruqaa">Aref Ruqaa</option>
            <option value="Arial">Arial</option>
            <option value="Times New Roman">Times Roman</option>
          </select>
          <div style="display:flex;align-items:center;gap:2px;min-width:0;">
            <button type="button" class="mz-btn-3d-emerald" style="width:26px;padding:0;font-size:15px;font-weight:800;" onpointerdown="event.preventDefault()" onmousedown="event.preventDefault()" onclick="ubahUkuranHurufStep(-1)" title="Perkecil">−</button>
            <input type="number" id="ukuranFontKitab" class="mz-input-3d" style="padding:0 2px;font-size:12px;" value="23" min="10" max="72" step="1" title="Ukuran Huruf (px)"
              onpointerdown="simpanPosisiKursorKitab()" ontouchstart="simpanPosisiKursorKitab()" onmousedown="simpanPosisiKursorKitab()" onchange="terapkanUkuranHurufManual(this.value)"
              onkeydown="if(event.key==='Enter'){event.preventDefault();terapkanUkuranHurufManual(this.value);}">
            <button type="button" class="mz-btn-3d-emerald" style="width:26px;padding:0;font-size:15px;font-weight:800;" onpointerdown="event.preventDefault()" onmousedown="event.preventDefault()" onclick="ubahUkuranHurufStep(1)" title="Perbesar">+</button>
          </div>
          <button type="button" class="mz-btn-3d-emerald" onpointerdown="event.preventDefault()" onmousedown="event.preventDefault()" onclick="terapkanGayaTeksKitab('bold')" title="Tebal">
            <svg class="mz-svg" viewBox="0 0 24 24"><path d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z"/><path d="M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z"/></svg>
          </button>
          <button type="button" class="mz-btn-3d-emerald" onpointerdown="event.preventDefault()" onmousedown="event.preventDefault()" onclick="terapkanGayaTeksKitab('italic')" title="Miring">
            <svg class="mz-svg" viewBox="0 0 24 24"><line x1="19" y1="4" x2="10" y2="4"/><line x1="14" y1="20" x2="5" y2="20"/><line x1="15" y1="4" x2="9" y2="20"/></svg>
          </button>
          <button type="button" class="mz-btn-3d-emerald" onpointerdown="event.preventDefault()" onmousedown="event.preventDefault()" onclick="terapkanGayaTeksKitab('underline')" title="Garis Bawah">
            <svg class="mz-svg" viewBox="0 0 24 24"><path d="M6 4v6a6 6 0 0 0 12 0V4"/><line x1="4" y1="20" x2="20" y2="20"/></svg>
          </button>
          <input type="color" id="warnaFontKitab" class="mz-color-3d" value="#29251e" onpointerdown="simpanPosisiKursorKitab()" ontouchstart="simpanPosisiKursorKitab()" onmousedown="simpanPosisiKursorKitab()" oninput="terapkanWarnaTeksKitab(this.value)" onchange="terapkanWarnaTeksKitab(this.value)" title="Pilih Warna Bebas">
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:2px;">
          <span style="font-size:10px;color:#e4c786;font-weight:700;letter-spacing:.6px;">WARNA CEPAT:</span>
          <button type="button" onpointerdown="event.preventDefault()" onmousedown="event.preventDefault()" onclick="terapkanWarnaTeksKitab('#29251e')" title="Hitam Syarah" style="width:28px;height:28px;border-radius:8px;border:1.5px solid rgba(255,255,255,.5);background:#29251e;cursor:pointer;"></button>
          <button type="button" onpointerdown="event.preventDefault()" onmousedown="event.preventDefault()" onclick="terapkanWarnaTeksKitab('#a00000')" title="Merah Matan" style="width:28px;height:28px;border-radius:8px;border:1.5px solid rgba(255,255,255,.65);background:#a00000;cursor:pointer;"></button>
          <button type="button" onpointerdown="event.preventDefault()" onmousedown="event.preventDefault()" onclick="terapkanWarnaTeksKitab('#0d5c3e')" title="Hijau" style="width:28px;height:28px;border-radius:8px;border:1.5px solid rgba(255,255,255,.5);background:#0d5c3e;cursor:pointer;"></button>
          <button type="button" onpointerdown="event.preventDefault()" onmousedown="event.preventDefault()" onclick="terapkanWarnaTeksKitab('#1d4ed8')" title="Biru" style="width:28px;height:28px;border-radius:8px;border:1.5px solid rgba(255,255,255,.5);background:#1d4ed8;cursor:pointer;"></button>
          <button type="button" onpointerdown="event.preventDefault()" onmousedown="event.preventDefault()" onclick="terapkanWarnaTeksKitab('#8a6933')" title="Emas Turats" style="width:28px;height:28px;border-radius:8px;border:1.5px solid rgba(255,255,255,.5);background:#8a6933;cursor:pointer;"></button>
          <button type="button" onpointerdown="event.preventDefault()" onmousedown="event.preventDefault()" onclick="terapkanWarnaTeksKitab('#a00000', true)" title="Jadikan Matan (Merah + Kurung)" style="height:28px;padding:0 9px;border-radius:8px;border:1px solid #ff9b9b;background:rgba(160,0,0,.35);color:#fff;font-size:11px;font-weight:700;cursor:pointer;">( ) Matan</button>
          <button type="button" onpointerdown="event.preventDefault()" onmousedown="event.preventDefault()" onclick="resetGayaDefaultKitab()" title="Reset ke Amiri 23px Hitam" style="height:28px;padding:0 9px;border-radius:8px;border:1px solid rgba(228,199,134,.5);background:rgba(255,255,255,.1);color:#f3dfb0;font-size:11px;font-weight:700;cursor:pointer;">Reset</button>
        </div>


        <div class="mz-tool-caption">✦ PARAGRAF &amp; JARAK BARIS</div>
        <div class="mz-grid-justify mz-grid-beranda-2">
          <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="aturPerataanParagrafKitab('right')" title="Rata Kanan">
            <svg class="mz-svg" viewBox="0 0 24 24"><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="12" x2="9" y2="12"/><line x1="21" y1="18" x2="7" y2="18"/></svg>
          </button>
          <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="aturPerataanParagrafKitab('center')" title="Rata Tengah">
            <svg class="mz-svg" viewBox="0 0 24 24"><line x1="21" y1="6" x2="3" y2="6"/><line x1="17" y1="12" x2="7" y2="12"/><line x1="19" y1="18" x2="5" y2="18"/></svg>
          </button>
          <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="aturPerataanParagrafKitab('left')" title="Rata Kiri">
            <svg class="mz-svg" viewBox="0 0 24 24"><line x1="21" y1="6" x2="3" y2="6"/><line x1="15" y1="12" x2="3" y2="12"/><line x1="17" y1="18" x2="3" y2="18"/></svg>
          </button>
          <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="aturPerataanParagrafKitab('justify')" title="Rata Penuh">
            <svg class="mz-svg" viewBox="0 0 24 24"><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="12" x2="3" y2="12"/><line x1="21" y1="18" x2="3" y2="18"/></svg>
          </button>
          <input type="number" id="spasiBarisKitab" class="mz-input-3d" value="2.2" min="1.0" max="4.0" step="0.1" title="Spasi Baris"
            onmousedown="simpanPosisiKursorKitab()" onchange="aturSpasiParagrafKitab('lineHeight', this.value)"
            onkeydown="if(event.key==='Enter'){event.preventDefault();aturSpasiParagrafKitab('lineHeight', this.value);}">
          <input type="number" id="jarakAtasKitab" class="mz-input-3d" value="0" min="0" max="150" step="2" title="Jarak Atas (px)"
            onmousedown="simpanPosisiKursorKitab()" onchange="aturSpasiParagrafKitab('marginTop', this.value + 'px')"
            onkeydown="if(event.key==='Enter'){event.preventDefault();aturSpasiParagrafKitab('marginTop', this.value + 'px');}">
          <input type="number" id="jarakBawahKitab" class="mz-input-3d" value="10" min="0" max="150" step="2" title="Jarak Bawah (px)"
            onmousedown="simpanPosisiKursorKitab()" onchange="aturSpasiParagrafKitab('marginBottom', this.value + 'px')"
            onkeydown="if(event.key==='Enter'){event.preventDefault();aturSpasiParagrafKitab('marginBottom', this.value + 'px');}">
        </div>
      </div>


      <div class="mz-menu-content" id="panelTabSisipkan">
        <div class="mz-tool-caption">✦ PILIH ELEMEN YANG AKAN DISISIPKAN</div>
        <div class="mz-grid-justify mz-grid-sisipkan-main">
          <button type="button" class="mz-btn-3d-emerald" id="subBtnSimbol" onmousedown="event.preventDefault()" onclick="toggleSubSisipkanKitab('simbol')">
            <svg class="mz-svg" viewBox="0 0 24 24"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
            <span>Simbol</span>
          </button>
          <button type="button" class="mz-btn-3d-emerald" id="subBtnIcon" onmousedown="event.preventDefault()" onclick="toggleSubSisipkanKitab('icon')">
            <svg class="mz-svg" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            <span>Icon</span>
          </button>
          <button type="button" class="mz-btn-3d-emerald" id="subBtnShapes" onmousedown="event.preventDefault()" onclick="toggleSubSisipkanKitab('shapes')">
            <svg class="mz-svg" viewBox="0 0 24 24"><rect x="3" y="3" width="8" height="8" rx="1"/><circle cx="17.5" cy="17.5" r="3.5"/><polygon points="17.5 3 21 9 14 9"/></svg>
            <span>Shapes</span>
          </button>
          <button type="button" class="mz-btn-3d-gold" onmousedown="event.preventDefault()" onclick="sisipkanNoteKitab()">
            <svg class="mz-svg" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
            <span>Note</span>
          </button>
          <button type="button" class="mz-btn-3d-gold" onmousedown="event.preventDefault()" onclick="sisipkanCatatanKakiKanvasKitab()">
            <svg class="mz-svg" viewBox="0 0 24 24"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><line x1="9" y1="7" x2="15" y2="7"/><line x1="9" y1="11" x2="13" y2="11"/></svg>
            <span>Catatan</span>
          </button>
        </div>


        <!-- SUB-PANEL 1: 20 KALIGRAFI -->
        <div id="subPanelSimbol" style="display:none;padding-top:12px;border-top:1px dashed rgba(228,199,134,0.3);">
          <div class="mz-grid-justify mz-grid-cols-5">
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, 'ﷲ')" title="Allah">
              <svg viewBox="0 0 60 44" style="width:42px;height:30px;"><text x="30" y="30" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="25" font-weight="bold">ﷲ</text></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, 'مُحَمَّدٌ')" title="Muhammad">
              <svg viewBox="0 0 64 44" style="width:44px;height:30px;"><text x="32" y="29" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="21" font-weight="bold">مُحَمَّدٌ</text></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, 'ﷻ')" title="Jalla Jalaluhu">
              <svg viewBox="0 0 64 44" style="width:44px;height:30px;"><text x="32" y="30" text-anchor="middle" fill="currentColor" font-family="Amiri, serif" font-size="26" font-weight="bold">ﷻ</text></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, 'سُبْحَانَهُ وَتَعَالَى')" title="Subhanahu wa Ta'ala">
              <svg viewBox="0 0 80 44" style="width:48px;height:30px;"><text x="40" y="19" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="14" font-weight="bold">سُبْحَانَهُ</text><text x="40" y="35" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="14" font-weight="bold">وَتَعَالَى</text></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, 'عَزَّ وَجَلَّ')" title="'Azza wa Jalla">
              <svg viewBox="0 0 76 44" style="width:46px;height:30px;"><text x="38" y="29" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="20" font-weight="bold">عَزَّ وَجَلَّ</text></svg>
            </button>


            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, 'ﷺ')" title="Shallallahu 'alaihi wa sallam">
              <svg viewBox="0 0 64 44" style="width:44px;height:30px;"><text x="32" y="30" text-anchor="middle" fill="currentColor" font-family="Amiri, serif" font-size="26" font-weight="bold">ﷺ</text></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, 'صَلَّى اللّٰهُ عَلَيْهِ وَآلِهِ وَسَلَّمَ')" title="Shallallahu 'alaihi wa alihi wa sallam">
              <svg viewBox="0 0 88 44" style="width:50px;height:30px;"><text x="44" y="19" text-anchor="middle" fill="currentColor" font-family="Amiri, serif" font-size="14" font-weight="bold">صَلَّى اللّٰهُ عَلَيْهِ</text><text x="44" y="35" text-anchor="middle" fill="currentColor" font-family="Amiri, serif" font-size="14" font-weight="bold">وَآلِهِ وَسَلَّمَ</text></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, 'عَلَيْهِ السَّلَامُ')" title="'Alaihis salam">
              <svg viewBox="0 0 80 44" style="width:48px;height:30px;"><text x="40" y="19" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="14" font-weight="bold">عَلَيْهِ</text><text x="40" y="35" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="14" font-weight="bold">السَّلَامُ</text></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, 'عَلَيْهِمُ السَّلَامُ')" title="'Alaihimus salam">
              <svg viewBox="0 0 80 44" style="width:48px;height:30px;"><text x="40" y="19" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="14" font-weight="bold">عَلَيْهِمُ</text><text x="40" y="35" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="14" font-weight="bold">السَّلَامُ</text></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '﷽')" title="Bismillahirrahmanirrahim">
              <svg viewBox="0 0 84 44" style="width:50px;height:30px;"><text x="42" y="29" text-anchor="middle" fill="currentColor" font-family="Amiri, serif" font-size="22" font-weight="bold">﷽</text></svg>
            </button>


            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, 'رَضِيَ اللّٰهُ عَنْهُ')" title="Radhiyallahu 'anhu">
              <svg viewBox="0 0 80 44" style="width:48px;height:30px;"><text x="40" y="19" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="14" font-weight="bold">رَضِيَ اللّٰهُ</text><text x="40" y="35" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="14" font-weight="bold">عَنْهُ</text></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, 'رَضِيَ اللّٰهُ عَنْهَا')" title="Radhiyallahu 'anha">
              <svg viewBox="0 0 80 44" style="width:48px;height:30px;"><text x="40" y="19" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="14" font-weight="bold">رَضِيَ اللّٰهُ</text><text x="40" y="35" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="14" font-weight="bold">عَنْهَا</text></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, 'رَضِيَ اللّٰهُ عَنْهُمْ')" title="Radhiyallahu 'anhum">
              <svg viewBox="0 0 80 44" style="width:48px;height:30px;"><text x="40" y="19" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="14" font-weight="bold">رَضِيَ اللّٰهُ</text><text x="40" y="35" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="14" font-weight="bold">عَنْهُمْ</text></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, 'رَحِمَهُ اللّٰهُ')" title="Rahimahullah">
              <svg viewBox="0 0 80 44" style="width:48px;height:30px;"><text x="40" y="19" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="14" font-weight="bold">رَحِمَهُ</text><text x="40" y="35" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="14" font-weight="bold">اللّٰهُ</text></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, 'رَحِمَهُمُ اللّٰهُ')" title="Rahimahumullah">
              <svg viewBox="0 0 80 44" style="width:48px;height:30px;"><text x="40" y="19" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="14" font-weight="bold">رَحِمَهُمُ</text><text x="40" y="35" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="14" font-weight="bold">اللّٰهُ</text></svg>
            </button>


            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, 'صَدَقَ اللّٰهُ الْعَظِيمُ')" title="Shadaqallahul 'Azhim">
              <svg viewBox="0 0 84 44" style="width:50px;height:30px;"><text x="42" y="19" text-anchor="middle" fill="currentColor" font-family="Amiri, serif" font-size="14" font-weight="bold">صَدَقَ اللّٰهُ</text><text x="42" y="35" text-anchor="middle" fill="currentColor" font-family="Amiri, serif" font-size="14" font-weight="bold">الْعَظِيمُ</text></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald mz-btn-caligraphy" onmousedown="event.preventDefault()" onclick="sisipkanTeksArabKitab('۞')" title="Tanda Pasal">۞</button>
            <button type="button" class="mz-btn-3d-emerald mz-btn-caligraphy" onmousedown="event.preventDefault()" onclick="sisipkanTeksArabKitab('۩')" title="Tanda Sajadah">۩</button>
            <button type="button" class="mz-btn-3d-emerald mz-btn-caligraphy" onmousedown="event.preventDefault()" onclick="sisipkanTeksArabKitab('﴿ ﴾')" title="Kurung Ayat">﴿ ﴾</button>
            <button type="button" class="mz-btn-3d-emerald mz-btn-caligraphy" onmousedown="event.preventDefault()" onclick="sisipkanTeksArabKitab('« »')" title="Kurung Kutipan">« »</button>
          </div>
        </div>


        <!-- SUB-PANEL 2: 24 ICON -->
        <div id="subPanelIcon" style="display:none;padding-top:12px;border-top:1px dashed rgba(228,199,134,0.3);">
          <div class="mz-grid-justify mz-grid-cols-6">
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '📖')" title="Kitab di Rehal">
              <svg class="mz-svg" viewBox="0 0 24 24"><path d="M2 6l10 3 10-3v10l-10 3-10-3V6z"/><line x1="12" y1="9" x2="12" y2="19"/><path d="M7 18l10 4M17 18L7 22"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '📕')" title="Kitab Terbuka">
              <svg class="mz-svg" viewBox="0 0 24 24"><path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/><path d="M16 4v5l1.5-1 1.5 1V4"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '✍')" title="Qalam & Tinta">
              <svg class="mz-svg" viewBox="0 0 24 24"><path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><rect x="14" y="16" width="7" height="5" rx="1"/><path d="M16 16v-2h3v2"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '📜')" title="Gulungan Manuskrip">
              <svg class="mz-svg" viewBox="0 0 24 24"><path d="M8 3h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h2z"/><path d="M4 17h12v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2z"/><line x1="9" y1="8" x2="16" y2="8"/><line x1="9" y1="12" x2="16" y2="12"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '📚')" title="Rak Maktabah">
              <svg class="mz-svg" viewBox="0 0 24 24"><path d="M4 9l8-6 8 6v12H4V9z"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="8" y1="10" x2="8" y2="15"/><line x1="11" y1="10" x2="11" y2="15"/><line x1="9" y1="15" x2="9" y2="21"/><line x1="15" y1="15" x2="15" y2="21"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '🎓')" title="Ijazah / Sanad">
              <svg class="mz-svg" viewBox="0 0 24 24"><path d="M6 3h12v14H6z"/><line x1="9" y1="7" x2="15" y2="7"/><line x1="9" y1="11" x2="13" y2="11"/><circle cx="16" cy="17" r="3"/><path d="M15 20l-1 3 2-1 2 1-1-3"/></svg>
            </button>


            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '🕌')" title="Masjid">
              <svg class="mz-svg" viewBox="0 0 24 24"><path d="M6 12c0-3.5 2.5-6 5-6s5 2.5 5 6"/><path d="M11 4v2"/><rect x="4" y="12" width="14" height="9"/><rect x="18" y="8" width="3" height="13"/><path d="M18 8l1.5-3L21 8"/><path d="M9 21v-4a2 2 0 0 1 4 0v4"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '☪')" title="Kubah Masjid">
              <svg class="mz-svg" viewBox="0 0 24 24"><path d="M4 19h16"/><path d="M6 19c0-5 2.5-8 6-8s6 3 6 8"/><path d="M12 7v4"/><path d="M13 5a2 2 0 1 0 0 3"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '🕋')" title="Ka'bah">
              <svg class="mz-svg" viewBox="0 0 24 24"><polygon points="12 3 20 7 20 17 12 21 4 17 4 7"/><polyline points="4 7 12 11 20 7"/><line x1="12" y1="11" x2="12" y2="21"/><polyline points="4 10 12 14 20 10"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '☪')" title="Bulan Sabit">
              <svg class="mz-svg" viewBox="0 0 24 24"><path d="M15 4a8 8 0 1 0 5 14 6.5 6.5 0 1 1-5-14z"/><polygon points="17 7 17.8 9 20 9.2 18.3 10.6 18.8 12.8 17 11.6 15.2 12.8 15.7 10.6 14 9.2 16.2 9"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '🏮')" title="Lentera Ilmu">
              <svg class="mz-svg" viewBox="0 0 24 24"><path d="M10 3h4l2 4H8l2-4z"/><polygon points="8 7 16 7 18 14 15 19 9 19 6 14"/><line x1="9" y1="19" x2="15" y2="19"/><path d="M12 11v4"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '۞')" title="Bintang Rub' el-Hizb">
              <svg class="mz-svg" viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12"/><rect x="6" y="6" width="12" height="12" transform="rotate(45 12 12)"/><circle cx="12" cy="12" r="2"/></svg>
            </button>


            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '👳')" title="Ulama / Kiai">
              <svg class="mz-svg" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M8 7c1.5-2 6.5-2 8 0"/><path d="M6 20c0-3.5 2.5-6 6-6s6 2.5 6 6"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '🧑‍🎓')" title="Santri">
              <svg class="mz-svg" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="3" rx="1"/><circle cx="12" cy="8" r="3"/><path d="M7 20v-5a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v5"/><rect x="15" y="13" width="3" height="4"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '📖')" title="Mengaji Kitab">
              <svg class="mz-svg" viewBox="0 0 24 24"><circle cx="8" cy="6" r="2.5"/><path d="M5 18v-5a3 3 0 0 1 3-3h2l2 4"/><path d="M14 14l6-2v6l-6 2v-6z"/><path d="M15 20l4 2M19 20l-4 2"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '👥')" title="Majelis Halaqah">
              <svg class="mz-svg" viewBox="0 0 24 24"><circle cx="12" cy="6" r="2.5"/><path d="M8 14c0-2 2-3.5 4-3.5s4 1.5 4 3.5"/><circle cx="5" cy="13" r="2"/><path d="M2 20c0-2 1.5-3 3-3s3 1 3 3"/><circle cx="19" cy="13" r="2"/><path d="M16 20c0-2 1.5-3 3-3s3 1 3 3"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '🤲')" title="Doa">
              <svg class="mz-svg" viewBox="0 0 24 24"><path d="M7 19V9a2 2 0 0 1 4 0v6"/><path d="M4 13v4a4 4 0 0 0 4 4h3"/><path d="M17 19V9a2 2 0 0 0-4 0v6"/><path d="M20 13v4a4 4 0 0 1-4 4h-3"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '🤝')" title="Ukhuwah">
              <svg class="mz-svg" viewBox="0 0 24 24"><path d="M3 11l4-4 5 5 5-5 4 4"/><path d="M7 15l5 4 5-4"/><path d="M3 11l4 4"/><path d="M21 11l-4 4"/></svg>
            </button>


            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '📿')" title="Tasbih">
              <svg class="mz-svg" viewBox="0 0 24 24"><circle cx="12" cy="10" r="6" stroke-dasharray="2 2"/><path d="M12 16v5"/><path d="M10 19l2-2 2 2"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '🕌')" title="Sajadah">
              <svg class="mz-svg" viewBox="0 0 24 24"><rect x="6" y="4" width="12" height="16" rx="1"/><path d="M9 16v-5a3 3 0 0 1 6 0v5"/><line x1="8" y1="2" x2="8" y2="4"/><line x1="12" y1="2" x2="12" y2="4"/><line x1="16" y1="2" x2="16" y2="4"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '🥁')" title="Bedug">
              <svg class="mz-svg" viewBox="0 0 24 24"><rect x="5" y="7" width="14" height="10" rx="3"/><line x1="9" y1="7" x2="12" y2="17"/><line x1="15" y1="7" x2="12" y2="17"/><path d="M7 17l-2 4M17 17l2 4"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '🪙')" title="Zakat & Sedekah">
              <svg class="mz-svg" viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="9" rx="2"/><line x1="9" y1="11" x2="15" y2="11"/><circle cx="12" cy="6" r="2.5"/><path d="M12 8.5V11"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '🌴')" title="Kurma">
              <svg class="mz-svg" viewBox="0 0 24 24"><path d="M3 17h18l-2 3H5l-2-3z"/><ellipse cx="9" cy="14" rx="3" ry="1.5"/><path d="M15 8h4l-1 7h-2l-1-7z"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '💡')" title="Pelita Ilmu">
              <svg class="mz-svg" viewBox="0 0 24 24"><path d="M5 14h10l-2 4H7l-2-4z"/><path d="M15 14c2 0 4-1 4-3s-2-2-4 0"/><path d="M9 11c0-2 1.5-3 1.5-4.5C10.5 8 12 9 12 11"/><line x1="6" y1="20" x2="14" y2="20"/></svg>
            </button>
          </div>
        </div>


        ${buatHtmlSubPanelShapesKitab()}
      </div>
    </div>
  `;
}
/* =========================================================
   SUB-PANEL 20 SHAPES, LOGIKA EDITOR & RESIZE 8 ARAH
========================================================= */
function buatHtmlSubPanelShapesKitab() {
  return `
    <div id="subPanelShapes" style="display:none;padding-top:12px;border-top:1px dashed rgba(228,199,134,0.3);">
      <div class="mz-grid-justify mz-grid-cols-5">
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_01')" title="Kartus Kubah Agung">
          <svg class="mz-svg" viewBox="0 0 32 24"><path d="M16 2 L20 6 H28 V18 H20 L16 22 L12 18 H4 V6 H12 Z"/><rect x="7" y="8" width="18" height="8" rx="1"/></svg>
        </button>
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_02')" title="Kartus Kubah Ganda">
          <svg class="mz-svg" viewBox="0 0 32 24"><path d="M16 2 Q20 6 24 6 H29 V18 H24 Q20 18 16 22 Q12 18 8 18 H3 V6 H8 Q12 6 16 2 Z"/><line x1="9" y1="12" x2="23" y2="12"/></svg>
        </button>
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_03')" title="Kartus Sayap Berlekuk">
          <svg class="mz-svg" viewBox="0 0 32 24"><path d="M8 4 H24 C24 7 27 8 29 12 C27 16 24 17 24 20 H8 C8 17 5 16 3 12 C5 8 8 7 8 4 Z"/></svg>
        </button>
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_04')" title="Kartus Oval Bersayap">
          <svg class="mz-svg" viewBox="0 0 32 24"><ellipse cx="16" cy="12" rx="10" ry="7"/><path d="M2 12 Q5 7 6 12 Q5 17 2 12 M30 12 Q27 7 26 12 Q27 17 30 12"/></svg>
        </button>
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_05')" title="Pita Gulungan Judul">
          <svg class="mz-svg" viewBox="0 0 32 24"><rect x="6" y="5" width="20" height="14" rx="2"/><path d="M6 8 H3 V16 H6 M26 8 H29 V16 H26"/></svg>
        </button>


        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_06')" title="Bingkai Sulur Sudut">
          <svg class="mz-svg" viewBox="0 0 32 24"><rect x="4" y="4" width="24" height="16" rx="2"/><path d="M4 9 C7 9 9 7 9 4 M28 9 C25 9 23 7 23 4 M4 15 C7 15 9 17 9 20 M28 15 C25 15 23 17 23 20"/></svg>
        </button>
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_07')" title="Bingkai Spiral Vintage">
          <svg class="mz-svg" viewBox="0 0 32 24"><rect x="5" y="4" width="22" height="16" rx="5"/><circle cx="5" cy="4" r="2"/><circle cx="27" cy="4" r="2"/><circle cx="5" cy="20" r="2"/><circle cx="27" cy="20" r="2"/></svg>
        </button>
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_08')" title="Bingkai Sudut Berlian">
          <svg class="mz-svg" viewBox="0 0 32 24"><rect x="4" y="4" width="24" height="16"/><polygon points="4,2 6,4 4,6 2,4" fill="currentColor"/><polygon points="28,2 30,4 28,6 26,4" fill="currentColor"/><polygon points="4,18 6,20 4,22 2,20" fill="currentColor"/><polygon points="28,18 30,20 28,22 26,20" fill="currentColor"/></svg>
        </button>
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_09')" title="Bingkai Kurva Melingkar">
          <svg class="mz-svg" viewBox="0 0 32 24"><rect x="4" y="4" width="24" height="16" rx="8"/><rect x="7" y="6.5" width="18" height="11" rx="5"/></svg>
        </button>
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_10')" title="Bingkai Siku Turats">
          <svg class="mz-svg" viewBox="0 0 32 24"><rect x="5" y="5" width="22" height="14"/><path d="M3 9V3h6M29 9V3h-6M3 15v6h6M29 15v6h-6" stroke-width="2.4"/></svg>
        </button>


        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_11')" title="Bingkai Matan Ganda">
          <svg class="mz-svg" viewBox="0 0 32 24"><rect x="3" y="3" width="26" height="18" rx="3" stroke="#ff8a8a"/><rect x="6" y="6" width="20" height="12" rx="1.5" stroke="#ff8a8a"/></svg>
        </button>
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_12')" title="Bingkai Matan Bermahkota">
          <svg class="mz-svg" viewBox="0 0 32 24"><rect x="4" y="6" width="24" height="14" rx="3" stroke="#ff8a8a"/><polygon points="16,2 19,6 13,6" fill="#ff8a8a"/></svg>
        </button>
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_13')" title="Bingkai Kaidah Pilar Emas">
          <svg class="mz-svg" viewBox="0 0 32 24"><rect x="4" y="4" width="24" height="16" rx="2"/><line x1="24" y1="4" x2="24" y2="20" stroke-width="4"/></svg>
        </button>
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_14')" title="Bingkai Dalil & Hadis">
          <svg class="mz-svg" viewBox="0 0 32 24"><rect x="4" y="4" width="24" height="16" rx="4" stroke-dasharray="3 1.5"/><line x1="9" y1="10" x2="23" y2="10"/><line x1="11" y1="14" x2="21" y2="14"/></svg>
        </button>
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_15')" title="Bingkai Dua Kolom">
          <svg class="mz-svg" viewBox="0 0 32 24"><rect x="3" y="4" width="26" height="16" rx="2"/><line x1="16" y1="4" x2="16" y2="20"/></svg>
        </button>


        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_16')" title="Medali Rub' el-Hizb">
          <svg class="mz-svg" viewBox="0 0 32 24"><rect x="9" y="5" width="14" height="14"/><rect x="9" y="5" width="14" height="14" transform="rotate(45 16 12)"/><circle cx="16" cy="12" r="2"/></svg>
        </button>
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_17')" title="Medali Lingkaran Ganda">
          <svg class="mz-svg" viewBox="0 0 32 24"><circle cx="16" cy="12" r="8.5"/><circle cx="16" cy="12" r="6" stroke-dasharray="2 1.5"/></svg>
        </button>
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_18')" title="Medali Perisai">
          <svg class="mz-svg" viewBox="0 0 32 24"><polygon points="16,2 25,7 25,17 16,22 7,17 7,7"/><circle cx="16" cy="12" r="3"/></svg>
        </button>
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_19')" title="Garis Pembatas Sulur">
          <svg class="mz-svg" viewBox="0 0 32 24"><path d="M2 12 H11 Q16 5 21 12 H30"/><path d="M11 12 Q16 19 21 12"/></svg>
        </button>
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_20')" title="Garis Pembatas Ganda">
          <svg class="mz-svg" viewBox="0 0 32 24"><line x1="2" y1="10" x2="12" y2="10"/><line x1="2" y1="14" x2="12" y2="14"/><polygon points="16,8 19,12 16,16 13,12"/><line x1="20" y1="10" x2="30" y2="10"/><line x1="20" y1="14" x2="30" y2="14"/></svg>
        </button>
      </div>
    </div>
  `;
}


function toggleMenuEditorKitab(namaMenu) {
  const btnBeranda = document.getElementById("tabBtnBeranda");
  const btnSisipkan = document.getElementById("tabBtnSisipkan");
  const panelBeranda = document.getElementById("panelTabBeranda");
  const panelSisipkan = document.getElementById("panelTabSisipkan");
  if (!btnBeranda || !btnSisipkan || !panelBeranda || !panelSisipkan) return;
  if (window.tabEditorKitabAktif === namaMenu) {
    window.tabEditorKitabAktif = "";
    btnBeranda.classList.remove("active");
    btnSisipkan.classList.remove("active");
    panelBeranda.classList.remove("open");
    panelSisipkan.classList.remove("open");
    return;
  }
  window.tabEditorKitabAktif = namaMenu;
  if (namaMenu === "sisipkan") {
    btnBeranda.classList.remove("active");
    panelBeranda.classList.remove("open");
    btnSisipkan.classList.add("active");
    panelSisipkan.classList.add("open");
  } else {
    btnSisipkan.classList.remove("active");
    panelSisipkan.classList.remove("open");
    btnBeranda.classList.add("active");
    panelBeranda.classList.add("open");
  }
}


window.subSisipkanAktif = "";
function toggleSubSisipkanKitab(jenis) {
  const daftar = ["simbol", "icon", "shapes"];
  const membukaBaru = window.subSisipkanAktif !== jenis;
  window.subSisipkanAktif = membukaBaru ? jenis : "";
  daftar.forEach(function(item) {
    const namaKapital = item.charAt(0).toUpperCase() + item.slice(1);
    const btn = document.getElementById("subBtn" + namaKapital);
    const panel = document.getElementById("subPanel" + namaKapital);
    const aktif = membukaBaru && item === jenis;
    if (panel) panel.style.display = aktif ? "block" : "none";
    if (btn) {
      btn.style.background = aktif ? "linear-gradient(135deg, #fff0c4 0%, #e4c786 45%, #b68c46 100%)" : "";
      btn.style.color = aktif ? "#09241b" : "";
      btn.style.borderColor = aktif ? "#fff5d6" : "";
    }
  });
}


function sisipkanShapeKitab(jenisShape) {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi || !window.modeEditorKitabAktif) {
    alert("Aktifkan Editor terlebih dahulu.");
    return;
  }
  const sudutSulur = `
    <svg contenteditable="false" viewBox="0 0 40 40" style="position:absolute;top:4px;right:4px;width:26px;height:26px;stroke:#8a6933;fill:none;stroke-width:1.8;pointer-events:none;"><path d="M36,4 H14 C8,4 6,10 10,13 C13,15 16,12 14,9 M36,4 V26 C36,32 30,34 27,30 C25,27 28,24 31,26"/></svg>
    <svg contenteditable="false" viewBox="0 0 40 40" style="position:absolute;top:4px;left:4px;width:26px;height:26px;stroke:#8a6933;fill:none;stroke-width:1.8;pointer-events:none;transform:scaleX(-1);"><path d="M36,4 H14 C8,4 6,10 10,13 C13,15 16,12 14,9 M36,4 V26 C36,32 30,34 27,30 C25,27 28,24 31,26"/></svg>
    <svg contenteditable="false" viewBox="0 0 40 40" style="position:absolute;bottom:4px;right:4px;width:26px;height:26px;stroke:#8a6933;fill:none;stroke-width:1.8;pointer-events:none;transform:scaleY(-1);"><path d="M36,4 H14 C8,4 6,10 10,13 C13,15 16,12 14,9 M36,4 V26 C36,32 30,34 27,30 C25,27 28,24 31,26"/></svg>
    <svg contenteditable="false" viewBox="0 0 40 40" style="position:absolute;bottom:4px;left:4px;width:26px;height:26px;stroke:#8a6933;fill:none;stroke-width:1.8;pointer-events:none;transform:scale(-1,-1);"><path d="M36,4 H14 C8,4 6,10 10,13 C13,15 16,12 14,9 M36,4 V26 C36,32 30,34 27,30 C25,27 28,24 31,26"/></svg>
  `;
  const daftarShapes = {
    shape_01: `<div class="mz-paragraf-kitab" dir="rtl" style="margin:18px auto;max-width:96%;text-align:center;"><svg contenteditable="false" viewBox="0 0 300 30" style="width:230px;height:24px;display:block;margin:0 auto -2px;fill:none;stroke:#8a6933;stroke-width:1.6;"><path d="M10,29 H105 Q130,29 150,4 Q170,29 195,29 H290"/><path d="M125,29 Q140,23 150,11 Q160,23 175,29" stroke-width="1.2"/><circle cx="150" cy="20" r="2.5" fill="#8a6933"/></svg><div style="border:2px solid #8a6933;border-radius:12px;padding:3px;background:rgba(138,105,51,0.09);"><div style="border:1px solid rgba(138,105,51,0.65);border-radius:9px;padding:10px 18px;color:#6b4e26;font-weight:bold;font-size:23px;">۞ كِتَابُ الطَّهَارَةِ ۞</div></div><svg contenteditable="false" viewBox="0 0 300 22" style="width:210px;height:18px;display:block;margin:-2px auto 0;fill:none;stroke:#8a6933;stroke-width:1.5;"><path d="M20,1 H115 Q135,1 150,18 Q165,1 185,1 H280"/></svg></div>`,
    shape_02: `<div class="mz-paragraf-kitab" dir="rtl" style="margin:18px auto;max-width:94%;text-align:center;"><svg contenteditable="false" viewBox="0 0 260 24" style="width:190px;height:20px;display:block;margin:0 auto -2px;fill:none;stroke:#8a6933;stroke-width:1.5;"><path d="M20,23 C60,23 95,18 130,3 C165,18 200,23 240,23"/><circle cx="130" cy="14" r="2" fill="#8a6933"/></svg><div style="padding:11px 22px;border:1.5px solid #8a6933;border-radius:22px;background:linear-gradient(180deg, rgba(228,199,134,0.22), rgba(138,105,51,0.08));box-shadow:inset 0 0 0 2.5px #fbf6ea, inset 0 0 0 4px rgba(138,105,51,0.55);color:#6b4e26;font-weight:bold;font-size:22px;">❖ بَابُ أَحْكَامِ الْمِيَاهِ ❖</div></div>`,
    shape_03: `<div class="mz-paragraf-kitab" dir="rtl" style="margin:16px auto;padding:13px 26px;border:2px solid #8a6933;border-radius:28px 8px 28px 8px;background:linear-gradient(135deg, rgba(228,199,134,0.2), rgba(138,105,51,0.06));box-shadow:inset 0 0 0 2.5px #fbf6ea, inset 0 0 0 4px rgba(138,105,51,0.55);text-align:center;color:#5c421e;font-weight:bold;">✦ عُنْوَانُ الْفَصْلِ ✦</div>`,
    shape_04: `<div class="mz-paragraf-kitab" dir="rtl" style="display:flex;align-items:center;justify-content:center;gap:8px;margin:16px auto;"><svg contenteditable="false" viewBox="0 0 54 34" style="width:42px;height:28px;stroke:#8a6933;fill:none;stroke-width:1.6;flex-shrink:0;"><path d="M52,17 C38,4 18,6 4,17 C18,28 38,30 52,17 Z"/><circle cx="28" cy="17" r="2.5" fill="#8a6933"/></svg><div style="min-width:170px;padding:10px 30px;border:2px solid #8a6933;border-radius:999px;background:rgba(138,105,51,0.09);box-shadow:inset 0 0 0 2.5px #fbf6ea, inset 0 0 0 4px rgba(138,105,51,0.55);text-align:center;color:#6b4e26;font-weight:bold;">فَصْلٌ</div><svg contenteditable="false" viewBox="0 0 54 34" style="width:42px;height:28px;stroke:#8a6933;fill:none;stroke-width:1.6;flex-shrink:0;transform:scaleX(-1);"><path d="M52,17 C38,4 18,6 4,17 C18,28 38,30 52,17 Z"/><circle cx="28" cy="17" r="2.5" fill="#8a6933"/></svg></div>`,
    shape_05: `<div class="mz-paragraf-kitab" dir="rtl" style="margin:16px auto;padding:10px 28px;border-top:2px solid #8a6933;border-bottom:2px solid #8a6933;border-right:6px double #8a6933;border-left:6px double #8a6933;border-radius:6px;background:rgba(138,105,51,0.1);text-align:center;color:#6b4e26;font-weight:bold;">۞ مَسْأَلَةٌ مُهِمَّةٌ ۞</div>`,
    shape_06: `<div class="mz-paragraf-kitab" dir="rtl" style="position:relative;margin:16px 0;padding:20px 24px;border:1.5px solid #8a6933;border-radius:10px;background:rgba(138,105,51,0.06);box-shadow:inset 0 0 0 3px #fbf6ea, inset 0 0 0 4px rgba(138,105,51,0.45);text-align:justify;">${sudutSulur}اكتب النص هنا داخل الإطار المزخرف...</div>`,
    shape_07: `<div class="mz-paragraf-kitab" dir="rtl" style="position:relative;margin:16px 0;padding:18px 22px;border:2px solid #8a6933;border-radius:20px;background:rgba(255,255,255,0.42);box-shadow:inset 0 0 0 3px #fbf6ea, inset 0 0 0 4.5px rgba(138,105,51,0.5);text-align:justify;"><span contenteditable="false" style="position:absolute;top:5px;right:10px;color:#8a6933;font-size:14px;">❧</span><span contenteditable="false" style="position:absolute;top:5px;left:10px;color:#8a6933;font-size:14px;transform:scaleX(-1);display:inline-block;">❧</span><span contenteditable="false" style="position:absolute;bottom:5px;right:10px;color:#8a6933;font-size:14px;transform:scaleY(-1);display:inline-block;">❧</span><span contenteditable="false" style="position:absolute;bottom:5px;left:10px;color:#8a6933;font-size:14px;transform:scale(-1,-1);display:inline-block;">❧</span>اكتب النص هنا...</div>`,
    shape_08: `<div class="mz-paragraf-kitab" dir="rtl" style="position:relative;margin:16px 0;padding:16px 20px;border:1.5px solid #8a6933;background:rgba(138,105,51,0.07);box-shadow:inset 0 0 0 3px #fbf6ea, inset 0 0 0 4px #8a6933;text-align:justify;"><span contenteditable="false" style="position:absolute;top:-7px;right:-6px;color:#8a6933;font-size:13px;">◆</span><span contenteditable="false" style="position:absolute;top:-7px;left:-6px;color:#8a6933;font-size:13px;">◆</span><span contenteditable="false" style="position:absolute;bottom:-7px;right:-6px;color:#8a6933;font-size:13px;">◆</span><span contenteditable="false" style="position:absolute;bottom:-7px;left:-6px;color:#8a6933;font-size:13px;">◆</span>اكتب النص هنا...</div>`,
    shape_09: `<div class="mz-paragraf-kitab" dir="rtl" style="margin:16px 0;padding:16px 24px;border:1.5px solid #8a6933;border-radius:36px;background:rgba(138,105,51,0.07);box-shadow:inset 0 0 0 3px #fbf6ea, inset 0 0 0 4.5px rgba(138,105,51,0.5);text-align:center;">اكتب النص هنا...</div>`,
    shape_10: `<div class="mz-paragraf-kitab" dir="rtl" style="position:relative;margin:16px 0;padding:16px 20px;border:1px solid rgba(138,105,51,0.45);background:rgba(138,105,51,0.05);text-align:justify;"><span contenteditable="false" style="position:absolute;top:-2px;right:-2px;width:18px;height:18px;border-top:3px solid #8a6933;border-right:3px solid #8a6933;"></span><span contenteditable="false" style="position:absolute;top:-2px;left:-2px;width:18px;height:18px;border-top:3px solid #8a6933;border-left:3px solid #8a6933;"></span><span contenteditable="false" style="position:absolute;bottom:-2px;right:-2px;width:18px;height:18px;border-bottom:3px solid #8a6933;border-right:3px solid #8a6933;"></span><span contenteditable="false" style="position:absolute;bottom:-2px;left:-2px;width:18px;height:18px;border-bottom:3px solid #8a6933;border-left:3px solid #8a6933;"></span>اكتب النص هنا...</div>`,
    shape_11: `<div class="mz-paragraf-kitab" dir="rtl" style="position:relative;margin:16px 0;padding:16px 20px;border:1.5px solid #a00000;border-radius:10px;background:rgba(160,0,0,0.045);box-shadow:inset 0 0 0 3px #fbf6ea, inset 0 0 0 4px rgba(160,0,0,0.45);color:#a00000;font-weight:bold;text-align:justify;"><span contenteditable="false" style="position:absolute;top:3px;right:7px;font-size:12px;color:#a00000;">❖</span><span contenteditable="false" style="position:absolute;top:3px;left:7px;font-size:12px;color:#a00000;">❖</span><span contenteditable="false" style="position:absolute;bottom:3px;right:7px;font-size:12px;color:#a00000;">❖</span><span contenteditable="false" style="position:absolute;bottom:3px;left:7px;font-size:12px;color:#a00000;">❖</span>(اكتب نص المتن هنا...)</div>`,
    shape_12: `<div class="mz-paragraf-kitab" dir="rtl" style="margin:16px 0;text-align:center;"><div contenteditable="false" style="color:#a00000;font-size:14px;margin-bottom:-4px;">۞ ✦ ۞</div><div style="padding:14px 18px;border:1.5px solid #a00000;border-radius:14px;background:rgba(160,0,0,0.05);color:#a00000;font-weight:bold;text-align:justify;">(قَالَ الْمُصَنِّفُ رَحِمَهُ اللّٰهُ...)</div></div>`,
    shape_13: `<div class="mz-paragraf-kitab" dir="rtl" style="margin:16px 0;padding:14px 18px;border-right:5px solid #8a6933;border-top:1px solid rgba(138,105,51,0.5);border-bottom:1px solid rgba(138,105,51,0.5);border-left:1px solid rgba(138,105,51,0.5);border-radius:8px;background:rgba(138,105,51,0.09);text-align:justify;"><strong style="color:#6b4e26;">❖ الْقَاعِدَةُ الْفِقْهِيَّةُ:</strong> اكتب القاعدة هنا...</div>`,
    shape_14: `<div class="mz-paragraf-kitab" dir="rtl" style="margin:16px 0;padding:14px 18px;border:1.5px dashed #8a6933;border-radius:12px;background:rgba(255,255,255,0.48);text-align:justify;"><strong style="color:#6b4e26;">📖 الدَّلِيلُ الشَّرْعِيُّ:</strong> قَالَ اللّٰهُ تَعَالَى: ﴿ ... ﴾</div>`,
    shape_15: `<div class="mz-paragraf-kitab" dir="rtl" style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:16px 0;padding:14px;border:1.5px solid #8a6933;border-radius:10px;background:rgba(138,105,51,0.06);box-shadow:inset 0 0 0 2px #fbf6ea, inset 0 0 0 3px rgba(138,105,51,0.4);"><div style="padding-left:12px;border-left:1.5px solid rgba(138,105,51,0.5);text-align:justify;">القول الأول / المتن...</div><div style="text-align:justify;">القول الثاني / الشرح...</div></div>`,
    shape_16: `<div class="mz-paragraf-kitab" dir="rtl" style="text-align:center;margin:14px 0;"><span style="display:inline-flex;align-items:center;justify-content:center;min-width:46px;height:46px;padding:0 12px;border:2px solid #8a6933;border-radius:10px;background:rgba(138,105,51,0.12);box-shadow:inset 0 0 0 2px #fbf6ea, inset 0 0 0 3.5px rgba(138,105,51,0.55);color:#6b4e26;font-weight:bold;font-size:21px;">۞ ١ ۞</span></div>`,
    shape_17: `<div class="mz-paragraf-kitab" dir="rtl" style="text-align:center;margin:14px 0;"><span style="display:inline-flex;align-items:center;justify-content:center;min-width:48px;height:48px;padding:0 12px;border:2px solid #8a6933;border-radius:50%;background:radial-gradient(circle, rgba(228,199,134,0.28), rgba(138,105,51,0.1));box-shadow:inset 0 0 0 2.5px #fbf6ea, inset 0 0 0 4px rgba(138,105,51,0.6);color:#6b4e26;font-weight:bold;font-size:21px;">١</span></div>`,
    shape_18: `<div class="mz-paragraf-kitab" dir="rtl" style="text-align:center;margin:14px 0;"><span style="display:inline-flex;align-items:center;justify-content:center;min-width:52px;height:44px;padding:0 16px;border:1.5px solid #8a6933;border-radius:6px 6px 22px 22px;background:rgba(138,105,51,0.12);box-shadow:inset 0 0 0 2px #fbf6ea, inset 0 0 0 3px rgba(138,105,51,0.5);color:#6b4e26;font-weight:bold;font-size:20px;">١</span></div>`,
    shape_19: `<div class="mz-paragraf-kitab" dir="rtl" style="display:flex;align-items:center;gap:10px;margin:16px 0;color:#8a6933;user-select:none;"><span style="flex:1;height:1.5px;background:linear-gradient(90deg, transparent, #8a6933);"></span><span style="font-size:17px;">❧ ۞ ❧</span><span style="flex:1;height:1.5px;background:linear-gradient(90deg, #8a6933, transparent);"></span></div>`,
    shape_20: `<div class="mz-paragraf-kitab" dir="rtl" style="display:flex;align-items:center;gap:10px;margin:16px 0;color:#8a6933;user-select:none;"><span style="flex:1;height:3px;border-top:1px solid #8a6933;border-bottom:1px solid #8a6933;"></span><span style="font-size:15px;">❖ ✦ ❖</span><span style="flex:1;height:3px;border-top:1px solid #8a6933;border-bottom:1px solid #8a6933;"></span></div>`
  };
  const mentahShape = daftarShapes[jenisShape] || "";
  if (!mentahShape) return;
  const htmlShape = `<div class="mz-shape-box" style="width:100%;min-height:54px;">${mentahShape}${buatHtmlPeganganShape()}</div>`;
  pulihkanSeleksiKitab();
  document.execCommand("insertHTML", false, htmlShape + '<p class="mz-paragraf-kitab" dir="rtl" style="text-align:justify;margin-bottom:10px;"><br></p>');
  if (typeof mzRefreshKotakMatan === "function") mzRefreshKotakMatan();
  catatRiwayatUndoKitab();
  jadwalkanSimpanDokumenKitab();
}


function sisipkanNoteKitab() {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi || !window.modeEditorKitabAktif) { alert("Aktifkan Editor terlebih dahulu."); return; }
  const teksNote = prompt("Masukkan isi Note / Catatan Faidah:");
  if (teksNote === null || !teksNote.trim()) return;
  const htmlNote = '<div class="mz-paragraf-kitab" dir="auto" style="margin:14px 0;padding:12px 16px;border-radius:10px;border:1px solid #9c7a3c;background:rgba(156,122,60,0.12);color:#3b2d18;font-size:16px;line-height:1.7;"><strong style="color:#795b32;">✦ NOTE / CATATAN:</strong> ' + escapeHTML(teksNote.trim()) + '</div><p class="mz-paragraf-kitab" dir="rtl" style="text-align:justify;margin-bottom:10px;"><br></p>';
  pulihkanSeleksiKitab();
  document.execCommand("insertHTML", false, htmlNote);
  catatRiwayatUndoKitab();
  jadwalkanSimpanDokumenKitab();
}


function sisipkanCatatanKakiKanvasKitab() {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi || !window.modeEditorKitabAktif) { alert("Aktifkan Editor terlebih dahulu."); return; }
  const keterangan = prompt("Masukkan isi keterangan catatan kaki:");
  if (keterangan === null || !keterangan.trim()) return;
  let wadahCatatan = isi.querySelector(".mz-catatan-kitab");
  if (!wadahCatatan) {
    wadahCatatan = document.createElement("div");
    wadahCatatan.className = "mz-catatan-kitab";
    wadahCatatan.setAttribute("dir", "rtl");
    wadahCatatan.style.cssText = "border-top:1px solid #a00000;margin-top:20px;padding-top:10px;font-size:15px;line-height:1.8;";
    isi.appendChild(wadahCatatan);
  }
  const nomorBaru = wadahCatatan.querySelectorAll("p").length + 1;
  const nomorArab = angkaArab(nomorBaru);
  pulihkanSeleksiKitab();
  document.execCommand("insertHTML", false, `<sup contenteditable="false" style="color:#a00000;font-weight:bold;font-size:12px;margin:0 2px;">(${nomorArab})</sup>`);
  const itemCatatan = document.createElement("p");
  itemCatatan.setAttribute("dir", "rtl");
  itemCatatan.style.cssText = "margin:4px 0;text-align:right;";
  itemCatatan.innerHTML = `<strong style="color:#a00000;">(${nomorArab})</strong> ` + escapeHTML(keterangan.trim());
  wadahCatatan.appendChild(itemCatatan);
  catatRiwayatUndoKitab();
  jadwalkanSimpanDokumenKitab();
}


function aktifkanEditorKitab() {
  const isi = document.getElementById("isiHalamanArab");
  const tombol = document.getElementById("tombolEditorKitab");
  const menuBar = document.getElementById("mzMenuBarKitab");
  const btnBeranda = document.getElementById("tabBtnBeranda");
  const btnSisipkan = document.getElementById("tabBtnSisipkan");
  const panelBeranda = document.getElementById("panelTabBeranda");
  const panelSisipkan = document.getElementById("panelTabSisipkan");
  const tombolSimpan = document.getElementById("tombolSimpanManualKitab");
  const tombolReset = document.getElementById("tombolResetAsliKitab");
  if (!isi || !tombol) return;
  const akanAktif = !window.modeEditorKitabAktif;
  window.modeEditorKitabAktif = akanAktif;
  window.tabEditorKitabAktif = "";
  if (akanAktif) {
    try { document.execCommand("defaultParagraphSeparator", false, "p"); } catch (e) {}
    isi.querySelectorAll(".mz-lastline-dots").forEach(function(el) { el.remove(); });
    isi.contentEditable = "true";
    isi.style.outline = "2px solid rgba(228,199,134,.75)";
    isi.style.padding = "12px";
    isi.style.borderRadius = "8px";
    isi.style.minHeight = "420px";
    if (!window.undoStackKitab.length) window.undoStackKitab = [isi.innerHTML];
    tombol.textContent = "✓ Selesai Mengedit";
    if (menuBar) menuBar.style.display = "grid";
    if (tombolSimpan) tombolSimpan.style.display = "inline-flex";
    if (tombolReset) tombolReset.style.display = "inline-flex";
    const bBagi = document.getElementById("tombolBagi9BarisKitab"); if (bBagi) bBagi.style.display = "inline-flex";
    if (btnBeranda) btnBeranda.classList.remove("active");
    if (btnSisipkan) btnSisipkan.classList.remove("active");
    if (panelBeranda) panelBeranda.classList.remove("open");
    if (panelSisipkan) panelSisipkan.classList.remove("open");
    const status = document.getElementById("statusSimpanKitab");
    if (status) status.textContent = "Editor Aktif. Klik menu BERANDA atau SISIPKAN untuk memunculkan alat.";
  } else {
    simpanDokumenKitabSekarang(true, true);
    isi.contentEditable = "false";
    if (typeof window.mzApplyLastLineDots === "function") setTimeout(window.mzApplyLastLineDots, 60);
    isi.style.outline = "none";
    isi.style.padding = "0";
    tombol.textContent = "✎ Aktifkan Editor";
    if (menuBar) menuBar.style.display = "none";
    if (panelBeranda) panelBeranda.classList.remove("open");
    if (panelSisipkan) panelSisipkan.classList.remove("open");
    if (tombolSimpan) tombolSimpan.style.display = "none";
    if (tombolReset) tombolReset.style.display = "none";
    const bBagi = document.getElementById("tombolBagi9BarisKitab"); if (bBagi) bBagi.style.display = "none";
  }
}


function dapatkanParagrafKursorKitab() {
  const isi = document.getElementById("isiHalamanArab");
  const sel = window.getSelection();
  if (isi && sel && sel.rangeCount) {
    let node = sel.getRangeAt(0).startContainer;
    if (node.nodeType === 3) node = node.parentElement;
    if (node && isi.contains(node)) {
      const paragraf = node.closest("p, div");
      if (paragraf && paragraf !== isi && isi.contains(paragraf)) {
        window.paragrafAktifKitab = paragraf;
        return paragraf;
      }
    }
  }
  if (window.paragrafAktifKitab && document.body.contains(window.paragrafAktifKitab)) {
    return window.paragrafAktifKitab;
  }
  return null;
}


function mzDapatkanDaftarParagrafTerpilih() {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi) return [];
  const skipSel = ".mz-blok-matan-atas, .mz-garis-pemisah-matan, .mz-catatan-kitab";
  const allP = Array.from(isi.querySelectorAll("p, div.mz-paragraf-kitab")).filter(function(el) {
    return el !== isi && !el.closest(skipSel);
  });
  const saved = window.rentangSeleksiKitab;
  const sel = window.getSelection ? window.getSelection() : null;
  let activeRange = null;
  if (sel && sel.rangeCount) {
    try {
      const lr = sel.getRangeAt(0);
      if (isi.contains(lr.commonAncestorContainer)) activeRange = lr;
    } catch (_) {}
  }
  if (!activeRange && saved) {
    try {
      if (isi.contains(saved.commonAncestorContainer)) activeRange = saved;
    } catch (_) {}
  }
  if (activeRange && !activeRange.collapsed) {
    const hits = allP.filter(function(p) {
      try { return activeRange.intersectsNode(p); } catch (_) { return false; }
    });
    if (hits.length) return hits;
  }
  const single = dapatkanParagrafKursorKitab();
  if (single && !single.closest(skipSel)) return [single];
  return allP.length ? allP : [isi];
}

function terapkanSpanGayaKitab(properti, nilai) {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi || !window.modeEditorKitabAktif) { alert("Aktifkan Editor terlebih dahulu."); return; }
  const cssProp = String(properti || "").replace(/[A-Z]/g, function(m) { return "-" + m.toLowerCase(); });
  const range = pulihkanSeleksiKitab();
  const sel = window.getSelection ? window.getSelection() : null;
  const targets = mzDapatkanDaftarParagrafTerpilih();
  const isMultiBlock = range && !range.collapsed && targets.length > 1;
  if (range && sel && !sel.isCollapsed && isi.contains(range.commonAncestorContainer) && !isMultiBlock) {
    const span = document.createElement("span");
    span.style.setProperty(cssProp, nilai, "important");
    try {
      const konten = range.extractContents();
      konten.querySelectorAll("span, font, b, strong, em, u, p, div").forEach(function(el) {
        if (el.classList && el.classList.contains("mz-catatan-kitab")) return;
        el.style.removeProperty(cssProp);
        if (el.tagName === "FONT" && properti === "fontFamily") el.removeAttribute("face");
        if (el.tagName === "FONT" && properti === "fontSize") el.removeAttribute("size");
      });
      span.appendChild(konten);
      range.insertNode(span);
      sel.removeAllRanges();
      const newRange = document.createRange();
      newRange.selectNodeContents(span);
      sel.addRange(newRange);
      window.rentangSeleksiKitab = newRange.cloneRange();
      window.paragrafAktifKitab = span.closest("p, div") || window.paragrafAktifKitab;
    } catch (e) {
      targets.forEach(function(p) {
        p.style.setProperty(cssProp, nilai, "important");
        p.querySelectorAll("span, font, b, strong, em, u").forEach(function(sp) {
          sp.style.removeProperty(cssProp);
        });
      });
    }
  } else {
    targets.forEach(function(p) {
      p.style.setProperty(cssProp, nilai, "important");
      p.querySelectorAll("span, font, b, strong, em, u").forEach(function(sp) {
        if (sp.closest(".mz-blok-matan-atas, .mz-garis-pemisah-matan, .mz-catatan-kitab")) return;
        sp.style.removeProperty(cssProp);
        if (sp.tagName === "FONT" && properti === "fontFamily") sp.removeAttribute("face");
        if (sp.tagName === "FONT" && properti === "fontSize") sp.removeAttribute("size");
      });
    });
    // Pertahankan blok seleksi agar tombol berikutnya bisa langsung diklik berurutan
    pulihkanSeleksiKitab();
  }
  catatRiwayatUndoKitab();
  jadwalkanSimpanDokumenKitab();
}


function terapkanFontKitabManual(namaFont) {
  const f = String(namaFont || "Amiri").trim();
  const formatted = f.includes(" ") ? "'" + f + "'" : f;
  const fallback = (f === "Arial" || f === "Times New Roman") ? (f === "Arial" ? ", sans-serif" : ", serif") : ", serif";
  terapkanSpanGayaKitab("fontFamily", formatted + fallback);
}
function terapkanUkuranHurufManual(ukuran) {
  const angka = Math.min(72, Math.max(10, Number(ukuran) || 23));
  terapkanSpanGayaKitab("fontSize", angka + "px");
}
function ubahUkuranHurufStep(delta) {
  const inp = document.getElementById("ukuranFontKitab");
  const cur = Number((inp && inp.value) || 23);
  const next = Math.min(72, Math.max(10, cur + Number(delta || 0)));
  if (inp) inp.value = next;
  terapkanUkuranHurufManual(next);
}

function resetGayaDefaultKitab() {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi || !window.modeEditorKitabAktif) return;
  const fSel = document.getElementById("fontKitab");
  const sInp = document.getElementById("ukuranFontKitab");
  const cInp = document.getElementById("warnaFontKitab");
  if (fSel) fSel.value = "Amiri";
  if (sInp) sInp.value = "23";
  if (cInp) cInp.value = "#29251e";
  terapkanSpanGayaKitab("fontFamily", "'Amiri', serif");
  terapkanSpanGayaKitab("fontSize", "23px");
  terapkanWarnaTeksKitab("#29251e", false);
}

function terapkanWarnaTeksKitab(warna, paksaMatanKurung) {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi || !window.modeEditorKitabAktif) { alert("Aktifkan Editor terlebih dahulu."); return; }
  const hex = String(warna || "#29251e").trim();
  const cInp = document.getElementById("warnaFontKitab");
  if (cInp && /^#[0-9a-f]{6}$/i.test(hex)) cInp.value = hex;
  const isRed = /#a00000|#b91c1c|#dc2626|#ef4444|#ff0000|#8b0000|red/i.test(hex);
  const saved = pulihkanSeleksiKitab();
  const sel = window.getSelection ? window.getSelection() : null;

  if (saved && sel && !sel.isCollapsed && isi.contains(saved.commonAncestorContainer)) {
    const selTextRaw = (sel.toString() || "").trim();
    try {
      const konten = saved.extractContents();
      // Bersihkan warna & atribut data-matan lama di dalam anak agar TIDAK dobel di kotak matan
      konten.querySelectorAll("span, font, b, strong, em, u").forEach(function(sp) {
        sp.style.removeProperty("color");
        sp.removeAttribute("data-matan");
        if (sp.tagName === "FONT") sp.removeAttribute("color");
      });
      const span = document.createElement("span");
      span.style.setProperty("color", hex, "important");
      if (paksaMatanKurung) {
        const bersih = selTextRaw.replace(/^[\(\[]+|[\)\]]+$/g, "").trim();
        span.textContent = "(" + bersih + ")";
        span.style.setProperty("font-weight", "bold");
        span.setAttribute("data-matan", "1");
      } else {
        span.appendChild(konten);
        if (isRed && /\([^)]+\)/.test(selTextRaw)) {
          span.setAttribute("data-matan", "1");
        }
      }
      saved.insertNode(span);
      sel.removeAllRanges();
      const newRange = document.createRange();
      newRange.selectNodeContents(span);
      sel.addRange(newRange);
      window.rentangSeleksiKitab = newRange.cloneRange();
      window.paragrafAktifKitab = span.closest("p, div") || window.paragrafAktifKitab;
    } catch (_) {
      try {
        document.execCommand("styleWithCSS", false, true);
        document.execCommand("foreColor", false, hex);
      } catch (__) {}
    }
  } else {
    const p = dapatkanParagrafKursorKitab() || isi;
    p.style.setProperty("color", hex, "important");
    p.querySelectorAll("span, font, b, strong, em, u").forEach(function(sp) {
      if (sp.closest(".mz-blok-matan-atas, .mz-garis-pemisah-matan")) return;
      sp.style.removeProperty("color");
      sp.removeAttribute("data-matan");
      if (sp.tagName === "FONT") sp.removeAttribute("color");
    });
  }
  if (typeof window.mzRefreshKotakMatan === "function") window.mzRefreshKotakMatan();
  catatRiwayatUndoKitab();
  jadwalkanSimpanDokumenKitab();
}


function terapkanGayaTeksKitab(jenis) {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi || !window.modeEditorKitabAktif) { alert("Aktifkan Editor terlebih dahulu."); return; }
  pulihkanSeleksiKitab();
  try { document.execCommand("styleWithCSS", false, true); } catch (_) {}
  try { document.execCommand(jenis, false, null); } catch (_) {}
  simpanPosisiKursorKitab();
  catatRiwayatUndoKitab();
  jadwalkanSimpanDokumenKitab();
}


function aturPerataanParagrafKitab(perataan) {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi || !window.modeEditorKitabAktif) { alert("Aktifkan Editor terlebih dahulu."); return; }
  const targets = mzDapatkanDaftarParagrafTerpilih();
  targets.forEach(function(p) {
    p.style.setProperty("text-align", perataan, "important");
    if (perataan === "justify") {
      p.style.setProperty("text-align-last", "start", "important");
    } else {
      p.style.removeProperty("text-align-last");
    }
  });
  pulihkanSeleksiKitab();
  catatRiwayatUndoKitab();
  jadwalkanSimpanDokumenKitab();
}


function aturSpasiParagrafKitab(properti, nilai) {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi || !window.modeEditorKitabAktif) return;
  const cssProp = String(properti || "").replace(/[A-Z]/g, function(m) { return "-" + m.toLowerCase(); });
  const targets = mzDapatkanDaftarParagrafTerpilih();
  targets.forEach(function(p) {
    p.style.setProperty(cssProp, nilai, "important");
  });
  pulihkanSeleksiKitab();
  catatRiwayatUndoKitab();
  jadwalkanSimpanDokumenKitab();
}


function sisipkanTeksArabKitab(teks) {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi || !window.modeEditorKitabAktif) { alert("Aktifkan Editor terlebih dahulu."); return; }
  pulihkanSeleksiKitab();
  document.execCommand("insertText", false, " " + teks + " ");
  catatRiwayatUndoKitab();
  jadwalkanSimpanDokumenKitab();
}


function sisipkanKaligrafiKitab(tombol, teksAsli) {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi || !window.modeEditorKitabAktif) { alert("Aktifkan Editor terlebih dahulu."); return; }
  const svgAsli = tombol ? tombol.querySelector("svg") : null;
  if (!svgAsli) { sisipkanTeksArabKitab(teksAsli); return; }
  const svgKlon = svgAsli.cloneNode(true);
  svgKlon.setAttribute("aria-label", teksAsli || "");
  svgKlon.style.display = "inline-block";
  svgKlon.style.verticalAlign = "middle";
  svgKlon.style.height = "1.55em";
  svgKlon.style.width = "auto";
  svgKlon.style.margin = "0 3px";
  pulihkanSeleksiKitab();
  document.execCommand("insertHTML", false, `<span class="mz-kaligrafi-inline" contenteditable="false" style="display:inline-block;vertical-align:middle;">${svgKlon.outerHTML}</span>&nbsp;`);
  catatRiwayatUndoKitab();
  jadwalkanSimpanDokumenKitab();
}


let timerSimpanDokumenKitab = null;
window.dokumenKitabBelumTersimpan = false;


document.addEventListener("selectionchange", function() {
  if (!window.modeEditorKitabAktif) return;
  const isi = document.getElementById("isiHalamanArab");
  if (!isi || !window.getSelection) return;
  const sel = window.getSelection();
  if (!sel || !sel.rangeCount) return;
  try {
    const r = sel.getRangeAt(0);
    if (isi.contains(r.commonAncestorContainer)) {
      window.rentangSeleksiKitab = r.cloneRange();
      let node = r.startContainer;
      if (node.nodeType === 3) node = node.parentElement;
      if (node && isi.contains(node)) {
        const p = node.closest("p, div");
        if (p && p !== isi && isi.contains(p)) window.paragrafAktifKitab = p;
      }
    }
  } catch (_) {}
});

["mouseup", "touchend", "keyup"].forEach(function(evtName) {
  document.addEventListener(evtName, function(event) {
    if (!window.modeEditorKitabAktif) return;
    const isi = document.getElementById("isiHalamanArab");
    if (!isi) return;
    if (event.target === isi || isi.contains(event.target)) {
      simpanPosisiKursorKitab();
    }
  }, { passive: true });
});

document.addEventListener("input", function(event) {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi || !window.modeEditorKitabAktif) return;
  if (!isi.contains(event.target) && event.target !== isi) return;
  rapikanParagrafKanvasKitab();
  simpanPosisiKursorKitab();
  jadwalkanSimpanDokumenKitab();
});


function jadwalkanSimpanDokumenKitab(lewatiCatatUndo) {
  if (!lewatiCatatUndo) catatRiwayatUndoKitab();
  window.dokumenKitabBelumTersimpan = true;
  clearTimeout(timerSimpanDokumenKitab);
  const status = document.getElementById("statusSimpanKitab");
  if (status) status.textContent = "Menunggu penyimpanan otomatis...";
  timerSimpanDokumenKitab = setTimeout(function() {
    simpanDokumenKitabSekarang(false);
  }, 900);
}


function simpanDokumenKitabSekarang(tampilkanNotif, syncCloud) {
  clearTimeout(timerSimpanDokumenKitab);
  timerSimpanDokumenKitab = null;
  const isi = document.getElementById("isiHalamanArab");
  const idKitab = window.idKitabAktif || window.idKitabHalamanAktif;
  const nomorHalaman = window.nomorHalamanAktif || (window.daftarHalamanAktif && window.daftarHalamanAktif[window.indexHalamanAktif]);
  if (!isi || !idKitab || !nomorHalaman) return;
  if (typeof mzStripSearchHighlights === "function") mzStripSearchHighlights(isi);
  // Simpan naskah Syarah murni tanpa kotak matan otomatis agar tidak pernah tersimpan dobel
  const cloneSave = isi.cloneNode(true);
  cloneSave.querySelectorAll(".mz-blok-matan-atas, .mz-garis-pemisah-matan, .mz-lastline-dots").forEach(function(el) {
    el.remove();
  });
  const kontenHTML = cloneSave.innerHTML;
  // Simpan instan ke perangkat agar halaman baru & tanpa batas selalu aman (offline/online)
  try {
    const localData = mzGetLocalPages(idKitab);
    if (!localData.pages.includes(Number(nomorHalaman))) {
      localData.pages.push(Number(nomorHalaman));
    }
    localData.contents[String(nomorHalaman)] = kontenHTML;
    mzSaveLocalPages(idKitab, localData);
    window.cacheHalamanKitab = window.cacheHalamanKitab || Object.create(null);
    window.cacheHalamanKitab[String(idKitab) + "|" + String(nomorHalaman)] = kontenHTML;
  } catch (e) {}
  const status = document.getElementById("statusSimpanKitab");
  if (status) status.textContent = "Menyimpan perubahan halaman...";
  window.dokumenKitabBelumTersimpan = false;
  const jamStr = new Date().toLocaleTimeString("id-ID");
  const gUser = (typeof window.mzPnGetUser === "function") ? window.mzPnGetUser() : null;
  if (!syncCloud) {
    if (status) status.textContent = "✓ Tersimpan lokal otomatis (" + jamStr + ") · Klik Simpan untuk sinkron cloud.";
    return;
  }
  if (gUser && gUser.token && typeof window.mzHfSimpanKitab === "function") {
    const kObj = (typeof kitabTerpilih !== "undefined" && kitabTerpilih) ? kitabTerpilih : {
      ID_KITAB: idKitab,
      JUDUL_KITAB: window.judulKitabAktif || idKitab
    };
    const pagesPatch = {};
    pagesPatch[String(nomorHalaman)] = kontenHTML;
    window.mzHfSimpanKitab(kObj, pagesPatch).then(function(hfRes) {
      if (hfRes && hfRes.ok) {
        if (status) status.textContent = "✓ Tersimpan lokal & cloud HF/D1 (" + jamStr + ")";
      } else {
        const msg = (hfRes && hfRes.error) ? hfRes.error : "tersimpan di perangkat";
        if (status) status.textContent = "✓ Tersimpan lokal (" + jamStr + ") · Cloud: " + msg;
      }
    }).catch(function() {
      if (status) status.textContent = "✓ Tersimpan lokal di perangkat (" + jamStr + ")";
    });
  } else {
    if (status) status.textContent = "✓ Tersimpan di perangkat (" + jamStr + ") · Login Google untuk sinkron cloud.";
  }
}


function pulihkanNaskahAsliKitab() {
  const yakin = confirm("Kembalikan halaman ini ke naskah asli hasil impor DOCX? Perubahan editan di halaman ini akan diganti naskah asli.");
  if (!yakin) return;
  renderHalamanKitab(true);
  setTimeout(function() { simpanDokumenKitabSekarang(false); }, 1200);
}


window.addEventListener("visibilitychange", function() {
  if (document.visibilityState === "hidden" && window.dokumenKitabBelumTersimpan) {
    simpanDokumenKitabSekarang(false);
  }
});


/* =========================================================
   PENGATUR UKURAN SHAPES MANUAL 8 ARAH
========================================================= */
window.shapeTerpilihKitab = null;
function buatHtmlPeganganShape() {
  const titik = ["n", "s", "e", "w", "nw", "ne", "sw", "se"].map(function(arah) {
    return `<span class="mz-rh" data-dir="${arah}" contenteditable="false" title="Tarik untuk mengubah ukuran"></span>`;
  }).join("");
  return titik + `<button type="button" class="mz-shape-del-btn" contenteditable="false" title="Hapus Bingkai">✕ Hapus</button>`;
}


function pastikanPeganganShapeLengkap(kotak) {
  if (!kotak) return;
  kotak.querySelectorAll(".mz-shape-resizer").forEach(function(el) { el.remove(); });
  if (kotak.querySelectorAll(".mz-rh").length < 8 || !kotak.querySelector(".mz-shape-del-btn")) {
    kotak.querySelectorAll(".mz-rh, .mz-shape-del-btn").forEach(function(el) { el.remove(); });
    kotak.insertAdjacentHTML("beforeend", buatHtmlPeganganShape());
  }
}


document.addEventListener("pointerdown", function(event) {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi || !window.modeEditorKitabAktif) return;
  const btnHapus = event.target.closest(".mz-shape-del-btn");
  if (btnHapus) {
    event.preventDefault();
    event.stopPropagation();
    const kotak = btnHapus.closest(".mz-shape-box");
    if (kotak) {
      kotak.remove();
      window.shapeTerpilihKitab = null;
      const mini = document.getElementById("mzShapeControlMini");
      if (mini) mini.style.display = "none";
      catatRiwayatUndoKitab();
      jadwalkanSimpanDokumenKitab();
    }
    return;
  }
  const pegangan = event.target.closest(".mz-rh");
  if (pegangan) {
    event.preventDefault();
    event.stopPropagation();
    const kotak = pegangan.closest(".mz-shape-box");
    if (!kotak) return;
    const arah = pegangan.dataset.dir || "se";
    const startX = event.clientX;
    const startY = event.clientY;
    const rectAwal = kotak.getBoundingClientRect();
    const startW = rectAwal.width;
    const startH = rectAwal.height;
    const maxW = isi.clientWidth || 600;
    if (pegangan.setPointerCapture) { try { pegangan.setPointerCapture(event.pointerId); } catch (e) {} }
    function saatDitarik(e) {
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      let lebarBaru = startW;
      let tinggiBaru = startH;
      if (arah.includes("e")) lebarBaru = startW + dx * 1.4;
      else if (arah.includes("w")) lebarBaru = startW - dx * 1.4;
      if (arah.includes("s")) tinggiBaru = startH + dy;
      else if (arah.includes("n")) tinggiBaru = startH - dy;
      if (arah.includes("e") || arah.includes("w")) {
        lebarBaru = Math.max(85, Math.min(maxW, lebarBaru));
        kotak.style.width = Math.round(lebarBaru) + "px";
      }
      if (arah.includes("n") || arah.includes("s")) {
        tinggiBaru = Math.max(36, tinggiBaru);
        kotak.style.height = Math.round(tinggiBaru) + "px";
        kotak.style.minHeight = Math.round(tinggiBaru) + "px";
      }
    }
    function selesaiTarik(e) {
      if (pegangan.releasePointerCapture) { try { pegangan.releasePointerCapture(e.pointerId); } catch (err) {} }
      document.removeEventListener("pointermove", saatDitarik);
      document.removeEventListener("pointerup", selesaiTarik);
      catatRiwayatUndoKitab();
      jadwalkanSimpanDokumenKitab();
    }
    document.addEventListener("pointermove", saatDitarik);
    document.addEventListener("pointerup", selesaiTarik);
    return;
  }
  const kotakShape = event.target.closest("#isiHalamanArab .mz-shape-box");
  document.querySelectorAll("#isiHalamanArab .mz-shape-box").forEach(function(el) { el.classList.remove("mz-shape-selected"); });
  if (kotakShape) {
    pastikanPeganganShapeLengkap(kotakShape);
    kotakShape.classList.add("mz-shape-selected");
    window.shapeTerpilihKitab = kotakShape;
    tampilkanKontrolMiniShape(kotakShape);
  } else if (!event.target.closest("#mzShapeControlMini")) {
    window.shapeTerpilihKitab = null;
    const mini = document.getElementById("mzShapeControlMini");
    if (mini) mini.style.display = "none";
  }
});


function tampilkanKontrolMiniShape(kotak) {
  let mini = document.getElementById("mzShapeControlMini");
  const panelShapes = document.getElementById("subPanelShapes");
  if (!panelShapes) return;
  if (!mini) {
    mini = document.createElement("div");
    mini.id = "mzShapeControlMini";
    mini.innerHTML = `
      <span>Lebar:</span>
      <input type="range" id="sliderLebarShape" min="20" max="100" value="100" oninput="ubahLebarShapeTerpilih(this.value)">
      <span id="labelLebarShape">100%</span>
      <button type="button" onclick="resetUkuranShapeTerpilih()" style="padding:4px 8px;border-radius:7px;border:1px solid #e4c786;background:rgba(228,199,134,0.18);color:#f5e8c8;font-weight:bold;cursor:pointer;">↺ Reset</button>
      <button type="button" onclick="hapusShapeTerpilih()" style="padding:4px 8px;border-radius:7px;border:1px solid #ff8a8a;background:rgba(160,0,0,0.35);color:#ffd1d1;font-weight:bold;cursor:pointer;">✕ Hapus</button>
    `;
    panelShapes.appendChild(mini);
  }
  panelShapes.style.display = "block";
  mini.style.display = "flex";
}


function ubahLebarShapeTerpilih(persen) {
  const kotak = window.shapeTerpilihKitab;
  if (!kotak) return;
  kotak.style.width = persen + "%";
  const lbl = document.getElementById("labelLebarShape");
  if (lbl) lbl.textContent = persen + "%";
  jadwalkanSimpanDokumenKitab();
}


function resetUkuranShapeTerpilih() {
  const kotak = window.shapeTerpilihKitab;
  if (!kotak) return;
  kotak.style.width = "100%";
  kotak.style.height = "auto";
  kotak.style.minHeight = "54px";
  const slider = document.getElementById("sliderLebarShape");
  const lbl = document.getElementById("labelLebarShape");
  if (slider) slider.value = 100;
  if (lbl) lbl.textContent = "100%";
  catatRiwayatUndoKitab();
  jadwalkanSimpanDokumenKitab();
}


function hapusShapeTerpilih() {
  const kotak = window.shapeTerpilihKitab;
  if (!kotak) return;
  kotak.remove();
  window.shapeTerpilihKitab = null;
  const mini = document.getElementById("mzShapeControlMini");
  if (mini) mini.style.display = "none";
  catatRiwayatUndoKitab();
  jadwalkanSimpanDokumenKitab();
}


/* =========================================================
   TEMPEL OTOMATIS (AMIRI 23px · SPASI 2.2) & BAGI 9 BARIS/HALAMAN
========================================================= */
function mzEscapeHtmlEditor(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function mzFormatParagrafAmiri23(teks) {
  const escaped = mzEscapeHtmlEditor(teks).replace(/\(([^()]+)\)/g, function(full) {
    return '<span data-matan="1" style="color:#a00000 !important;font-weight:bold;">' + full + '</span>';
  });
  const isArab = /[\u0600-\u06FF]/.test(teks);
  const dir = isArab ? "rtl" : "ltr";
  const align = isArab ? "justify" : "left";
  return '<p class="mz-paragraf-kitab" dir="' + dir + '" style="font-family:\'Amiri\',serif;font-size:23px;line-height:2.2;text-align:' + align + ';margin:0 0 10px;">' + escaped + '</p>';
}

document.addEventListener("paste", function(event) {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi || !window.modeEditorKitabAktif) return;
  if (!isi.contains(event.target) && event.target !== isi) return;
  const cd = event.clipboardData || window.clipboardData;
  if (!cd) return;
  const plain = cd.getData("text/plain");
  if (!plain || !plain.trim()) return;
  event.preventDefault();

  const lines = String(plain).replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n");
  const htmlParts = [];
  lines.forEach(function(ln) {
    const t = ln.replace(/[ \t]{2,}/g, " ").trim();
    if (t) htmlParts.push(mzFormatParagrafAmiri23(t));
  });
  const htmlHasil = htmlParts.join("");
  if (!htmlHasil) return;

  pulihkanSeleksiKitab();
  try {
    document.execCommand("insertHTML", false, htmlHasil);
  } catch (e) {
    isi.insertAdjacentHTML("beforeend", htmlHasil);
  }
  if (typeof prosesTampilanMatanDanSyarah === "function") prosesTampilanMatanDanSyarah();
  if (typeof window.mzRefreshKotakMatan === "function") window.mzRefreshKotakMatan();
  simpanPosisiKursorKitab();
  catatRiwayatUndoKitab();
  jadwalkanSimpanDokumenKitab();
  if (typeof mzShowToast === "function") mzShowToast("Ditempel otomatis: Amiri 23px · spasi 2,2");
});

function mzHitungPanjangHurufTampak(s) {
  // Abaikan harakat/tashkeel saat menghitung lebar baris agar akurat di layar
  return String(s || "").replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, "").length;
}

function mzSplitTeksPerBaris(rawText, barisPerHal, charPerBaris) {
  const maxLines = Math.max(1, Number(barisPerHal) || 9);
  const maxChars = Math.max(30, Number(charPerBaris) || 72);
  const paras = String(rawText || "")
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .split("\n")
    .map(function(l) { return l.replace(/[ \t]{2,}/g, " ").trim(); })
    .filter(Boolean);

  const pages = [];
  let curLines = [];
  let curCount = 0;

  const flushPage = function() {
    if (!curLines.length) return;
    pages.push(curLines.map(mzFormatParagrafAmiri23).join(""));
    curLines = [];
    curCount = 0;
  };

  paras.forEach(function(para) {
    const words = para.split(/\s+/);
    let lineBuf = "";
    let lineLen = 0;
    const paraWrapped = [];

    words.forEach(function(w) {
      const wl = mzHitungPanjangHurufTampak(w);
      if (lineBuf && lineLen + 1 + wl > maxChars) {
        paraWrapped.push(lineBuf.trim());
        lineBuf = w;
        lineLen = wl;
      } else {
        lineBuf = lineBuf ? (lineBuf + " " + w) : w;
        lineLen += (lineBuf === w ? wl : 1 + wl);
      }
    });
    if (lineBuf.trim()) paraWrapped.push(lineBuf.trim());

    // Masukkan paragraf baris demi baris ke halaman; begitu mencapai maxLines, lanjut halaman berikutnya
    let chunk = [];
    paraWrapped.forEach(function(ln) {
      if (curCount >= maxLines) {
        if (chunk.length) {
          curLines.push(chunk.join(" "));
          chunk = [];
        }
        flushPage();
      }
      chunk.push(ln);
      curCount += 1;
    });
    if (chunk.length) curLines.push(chunk.join(" "));
  });
  flushPage();
  return pages;
}

window.mzBukaModalBagi9Baris = function() {
  const idKitab = window.idKitabAktif || window.idKitabHalamanAktif;
  if (!idKitab) {
    if (typeof mzShowToast === "function") mzShowToast("Buka kitab terlebih dahulu.");
    return;
  }
  const old = document.getElementById("mzModalBagi9Baris");
  if (old) old.remove();

  const curPage = Number(window.nomorHalamanAktif || (window.daftarHalamanAktif && window.daftarHalamanAktif[window.indexHalamanAktif]) || 1);
  const modal = document.createElement("div");
  modal.id = "mzModalBagi9Baris";
  modal.style.cssText = "position:fixed;inset:0;z-index:200000;background:rgba(2,18,13,.75);display:flex;align-items:center;justify-content:center;padding:14px;box-sizing:border-box;";
  modal.innerHTML =
    '<div style="width:100%;max-width:560px;max-height:90vh;overflow:auto;background:#fffdf8;border:1.5px solid #8a6933;border-radius:16px;padding:18px;color:#2c1810;box-shadow:0 16px 40px rgba(0,0,0,.4);">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">' +
        '<div style="font-weight:800;font-size:15px;color:#0d5c3e;">📄 Upload / Bagi Teks Otomatis (Amiri 23px · Spasi 2,2)</div>' +
        '<button type="button" onclick="document.getElementById(\'mzModalBagi9Baris\')?.remove()" style="border:none;background:none;font-size:18px;cursor:pointer;color:#5c240c;">✕</button>' +
      '</div>' +
      '<div style="font-size:12px;opacity:.85;line-height:1.5;margin-bottom:10px;">Tempel seluruh teks atau unggah file <b>.txt / .md / .docx / .pdf</b>. Sistem akan otomatis membagi per <b>9 baris Syarah</b> tanpa memotong kata atau harakat, sekaligus mewarnai semua teks di dalam kurung <b>( )</b> menjadi merah maroon.</div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;align-items:center;">' +
        '<label style="display:inline-flex;align-items:center;gap:6px;padding:8px 12px;border-radius:10px;background:#0d5c3e;color:#f7ebd0;font-size:12px;font-weight:700;cursor:pointer;">' +
          '📎 Upload File' +
          '<input type="file" id="mzBagiFileInp" accept=".txt,.md,.docx,.pdf,.html" style="display:none;">' +
        '</label>' +
        '<label style="font-size:12px;font-weight:700;display:flex;align-items:center;gap:4px;">Baris/Hal:' +
          '<input type="number" id="mzBagiBarisInp" value="9" min="3" max="30" style="width:52px;padding:5px;border:1px solid #8a6933;border-radius:8px;text-align:center;">' +
        '</label>' +
        '<label style="font-size:12px;font-weight:700;display:flex;align-items:center;gap:4px;">Karakter/Baris:' +
          '<input type="number" id="mzBagiCharInp" value="72" min="35" max="140" style="width:56px;padding:5px;border:1px solid #8a6933;border-radius:8px;text-align:center;">' +
        '</label>' +
        '<label style="font-size:12px;font-weight:700;display:flex;align-items:center;gap:4px;">Mulai Hal:' +
          '<input type="number" id="mzBagiStartInp" value="' + curPage + '" min="1" style="width:56px;padding:5px;border:1px solid #8a6933;border-radius:8px;text-align:center;">' +
        '</label>' +
      '</div>' +
      '<textarea id="mzBagiTextInp" dir="auto" placeholder="Tempel seluruh teks Arab / Syarah di sini..." style="width:100%;height:210px;box-sizing:border-box;padding:10px;border:1.5px solid #8a6933;border-radius:10px;font-family:\'Amiri\',serif;font-size:18px;line-height:1.9;resize:vertical;"></textarea>' +
      '<div id="mzBagiPreviewInfo" style="font-size:12px;font-weight:700;color:#0d5c3e;margin:8px 0 12px;">Estimasi: 0 halaman</div>' +
      '<div style="display:flex;gap:8px;justify-content:flex-end;">' +
        '<button type="button" onclick="document.getElementById(\'mzModalBagi9Baris\')?.remove()" style="padding:9px 14px;border-radius:10px;border:1px solid #8a6933;background:#fff;color:#2c1810;font-weight:700;cursor:pointer;">Batal</button>' +
        '<button type="button" id="mzBagiApplyBtn" style="padding:9px 16px;border-radius:10px;border:none;background:linear-gradient(135deg,#0d5c3e,#16694a);color:#f7ebd0;font-weight:800;cursor:pointer;">Terapkan &amp; Bagi Halaman</button>' +
      '</div>' +
    '</div>';
  modal.addEventListener("click", function(ev) { if (ev.target === modal) modal.remove(); });
  document.body.appendChild(modal);

  const ta = document.getElementById("mzBagiTextInp");
  const barisInp = document.getElementById("mzBagiBarisInp");
  const charInp = document.getElementById("mzBagiCharInp");
  const startInp = document.getElementById("mzBagiStartInp");
  const infoEl = document.getElementById("mzBagiPreviewInfo");
  const fileInp = document.getElementById("mzBagiFileInp");

  const updateInfo = function() {
    const t = ta.value || "";
    if (!t.trim()) { infoEl.textContent = "Estimasi: 0 halaman"; return; }
    const pages = mzSplitTeksPerBaris(t, barisInp.value, charInp.value);
    const startNo = Math.max(1, Number(startInp.value) || 1);
    infoEl.textContent = "Estimasi: " + pages.length + " halaman (Hal. " + startNo + " s/d " + (startNo + pages.length - 1) + ")";
  };
  [ta, barisInp, charInp, startInp].forEach(function(el) { el.addEventListener("input", updateInfo); });

  fileInp.addEventListener("change", async function() {
    const f = fileInp.files && fileInp.files[0];
    if (!f) return;
    infoEl.textContent = "Membaca file " + f.name + "...";
    try {
      if (/\.(txt|md|html?)$/i.test(f.name)) {
        const raw = await f.text();
        ta.value = /\.html?$/i.test(f.name) ? raw.replace(/<[^>]+>/g, "\n") : raw;
      } else if (typeof window.mzParseAnyKitabFile === "function") {
        const parsed = await window.mzParseAnyKitabFile(f);
        const vals = parsed && parsed.pages ? Object.values(parsed.pages) : [];
        ta.value = vals.join("\n\n").replace(/<[^>]+>/g, " ").replace(/[ \t]{2,}/g, " ").trim();
      } else {
        ta.value = await f.text();
      }
      updateInfo();
    } catch (e) {
      infoEl.textContent = "Gagal membaca file: " + (e && e.message ? e.message : "format tidak didukung");
    }
  });

  document.getElementById("mzBagiApplyBtn").onclick = function() {
    const raw = (ta.value || "").trim();
    if (!raw) { alert("Tempel teks atau unggah file terlebih dahulu."); return; }
    const pages = mzSplitTeksPerBaris(raw, barisInp.value, charInp.value);
    if (!pages.length) return;
    const startNo = Math.max(1, Number(startInp.value) || 1);
    const localData = mzGetLocalPages(idKitab);
    localData.pages = Array.isArray(localData.pages) ? localData.pages : [];
    localData.contents = localData.contents || {};
    window.cacheHalamanKitab = window.cacheHalamanKitab || Object.create(null);

    pages.forEach(function(htmlPage, idx) {
      const no = startNo + idx;
      if (!localData.pages.includes(no)) localData.pages.push(no);
      localData.contents[String(no)] = htmlPage;
      window.cacheHalamanKitab[String(idKitab) + "|" + String(no)] = htmlPage;
    });
    localData.pages.sort(function(a, b) { return a - b; });
    mzSaveLocalPages(idKitab, localData);
    window.daftarHalamanAktif = localData.pages.slice();
    const targetIdx = window.daftarHalamanAktif.indexOf(startNo);
    window.indexHalamanAktif = targetIdx >= 0 ? targetIdx : 0;
    modal.remove();
    if (typeof renderHalamanKitab === "function") renderHalamanKitab();
    if (typeof mzShowToast === "function") {
      mzShowToast("✓ Berhasil dibagi menjadi " + pages.length + " halaman (Amiri 23px · spasi 2,2). Klik Simpan untuk sinkron cloud.");
    }
  };
};
