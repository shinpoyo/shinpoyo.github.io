// 画面 UI・ボタン・トレイ・わく選択・ヒント・題カード・マルチタッチ制御（spec 3・4-1・4-5・7-1）

import { LEVELS } from "./levels.js";
import { HUD_BOXES, slotCenter, slotRect, trayLayout, trayTileCenter, visibleLayers } from "./layout.js";
import { STRINGS } from "./strings.js";
import { drawLetterTileCanvas } from "./render.js";

// クリア済み花マークのインライン SVG（白ステッカー縁付き・xmlns を絶対に書かない: AC13）
function createFlowerBadgeSvg() {
  const wrap = document.createElement("span");
  wrap.className = "level-flower-badge";
  wrap.setAttribute("aria-hidden", "true");
  let backPetals = "";
  let petals = "";
  for (let i = 0; i < 6; i++) {
    const deg = -90 + i * 60;
    const rad = (deg * Math.PI) / 180;
    const cx = (32 + Math.cos(rad) * 11.5).toFixed(1);
    const cy = (32 + Math.sin(rad) * 11.5).toFixed(1);
    backPetals += `<ellipse cx="${cx}" cy="${cy}" rx="9.2" ry="13.2" fill="#FFFFFF" transform="rotate(${deg + 90} ${cx} ${cy})"/>`;
    petals += `<ellipse cx="${cx}" cy="${cy}" rx="6.2" ry="10" fill="#FF9EC4" transform="rotate(${deg + 90} ${cx} ${cy})"/>`;
  }
  wrap.innerHTML =
    `<svg viewBox="0 0 64 64" width="64" height="64">` +
    `${backPetals}${petals}` +
    `<circle cx="32" cy="32" r="9.5" fill="#FFD23F" stroke="#F4B400" stroke-width="1.8"/>` +
    `<circle cx="29.5" cy="29.5" r="2.6" fill="rgba(255,255,255,0.6)"/>` +
    `</svg>`;
  return wrap;
}

// めんえらびカード下部のミニからくりモチーフ（6面それぞれの遊びを絵で暗示・xmlns なし）
function createLevelMotifSvg(levelId) {
  const wrap = document.createElement("span");
  wrap.setAttribute("aria-hidden", "true");
  const shapes = {
    1: `<path d="M14 14 L38 22 H74 L98 24" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="5" stroke-linecap="round"/><circle cx="26" cy="12" r="5" fill="#FFD23F"/><circle cx="94" cy="24" r="5" fill="rgba(255,255,255,0.75)"/>`,
    2: `<path d="M16 26 L44 10 L70 26 H98" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="74" y="10" width="4" height="12" rx="1.5" fill="#FFFFFF"/><rect x="82" y="10" width="4" height="12" rx="1.5" fill="#FFFFFF"/><rect x="90" y="10" width="4" height="12" rx="1.5" fill="#FFFFFF"/>`,
    3: `<path d="M22 8 V24 Q22 30 34 26 L56 12" fill="none" stroke="rgba(255,255,255,0.88)" stroke-width="5" stroke-linecap="round"/><path d="M62 12 L74 16 L96 18" fill="none" stroke="rgba(255,255,255,0.75)" stroke-width="4.5" stroke-linecap="round"/><circle cx="54" cy="11" r="5" fill="#FFD23F"/>`,
    4: `<path d="M90 8 H52 L34 18 L52 28 H90" fill="none" stroke="rgba(255,255,255,0.88)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="84" cy="8" r="4.5" fill="#FFD23F"/>`,
    5: `<circle cx="24" cy="18" r="6" fill="#FFD23F"/><path d="M36 24 L56 16 L76 24" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="4.5" stroke-linecap="round"/><polygon points="56,19 50,29 62,29" fill="rgba(255,255,255,0.75)"/><circle cx="88" cy="14" r="5.5" fill="#8FE3CF" stroke="#FFFFFF" stroke-width="2"/>`,
    6: `<circle cx="20" cy="18" r="5.5" fill="#FFD23F"/><path d="M32 18 H48 M54 12 L64 24 L74 12" fill="none" stroke="rgba(255,255,255,0.88)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="88" cy="18" r="5.5" fill="#8FE3CF" stroke="#FFFFFF" stroke-width="2"/><circle cx="100" cy="10" r="3.5" fill="#FFE8A3"/>`,
  };
  wrap.innerHTML = `<svg class="level-motif" viewBox="0 0 112 36" width="112" height="36">${shapes[levelId] || ""}</svg>`;
  return wrap;
}

export class GameUI {
  constructor(handlers) {
    this.handlers = handlers;

    // マルチタッチ対策: 最初の1本だけ受け付ける
    this.activePointerId = null;
    this.lastPointerTapTime = -1000;

    // DOM 参照
    this.screenTitle = document.getElementById("screen-title");
    this.screenSelect = document.getElementById("screen-select");
    this.screenPlay = document.getElementById("screen-play");
    this.screenEnding = document.getElementById("screen-ending");

    this.btnStart = document.getElementById("btn-start");
    this.btnBack = document.getElementById("btn-back");
    this.btnSound = document.getElementById("btn-sound");
    this.iconSoundOn = document.getElementById("icon-sound-on");
    this.iconSoundOff = document.getElementById("icon-sound-off");
    this.btnRoll = document.getElementById("btn-roll");
    this.btnReplay = document.getElementById("btn-replay");
    this.btnNext = document.getElementById("btn-next");
    this.btnRestart = document.getElementById("btn-restart");

    this.selectPrompt = document.getElementById("select-prompt");
    this.levelGrid = document.getElementById("level-grid");
    this.hudShelf = document.getElementById("hud-shelf");
    this.slotLayer = document.getElementById("slot-layer");
    this.titleCard = document.getElementById("title-card");
    this.titleCardText = document.getElementById("title-card-text");
    this.trayGroup = document.getElementById("tray-group");
    this.trayBase = document.getElementById("tray-base");
    this.trayTiles = document.getElementById("tray-tiles");
    this.clearGroup = document.getElementById("clear-group");

    this.tileButtons = new Map();
    this.slotButtons = [];
    this.levelButtons = new Map();
    this.rollWasReady = false;
    this.trayHideTimer = null;

    this._applyStaticLayoutAndStrings();
    this._bindGlobalPointerReset();
    this._bindStaticButtons();
    this._buildLevelGrid();
  }

  _applyStaticLayoutAndStrings() {
    this.selectPrompt.textContent = STRINGS.selectPrompt;
    const setBox = (el, box) => {
      el.style.left = `${box.x}px`;
      el.style.top = `${box.y}px`;
      el.style.width = `${box.w}px`;
      el.style.height = `${box.h}px`;
    };
    setBox(this.btnBack, HUD_BOXES.back);
    setBox(this.btnSound, HUD_BOXES.sound);
    setBox(this.btnRoll, HUD_BOXES.roll);
    setBox(this.btnReplay, HUD_BOXES.replay);
    setBox(this.btnNext, HUD_BOXES.next);
    setBox(this.btnStart, HUD_BOXES.start);
    setBox(this.btnRestart, HUD_BOXES.restart);
    setBox(this.titleCard, HUD_BOXES.titleCard);

    this.btnBack.setAttribute("aria-label", STRINGS.aria.back);
    this.btnSound.setAttribute("aria-label", STRINGS.aria.sound);
    this.btnRoll.setAttribute("aria-label", STRINGS.aria.roll);
    this.btnReplay.setAttribute("aria-label", STRINGS.aria.replay);
    this.btnNext.setAttribute("aria-label", STRINGS.aria.next);
    this.btnRestart.setAttribute("aria-label", STRINGS.aria.restart);
    this.btnStart.setAttribute("aria-label", STRINGS.aria.start);

    const portraitText = document.getElementById("portrait-text");
    if (portraitText) portraitText.textContent = STRINGS.rotatePrompt;
  }

  _bindGlobalPointerReset() {
    window.addEventListener("pointercancel", (e) => {
      if (this.activePointerId === e.pointerId) {
        this.activePointerId = null;
      }
    });
    window.addEventListener("pointerup", (e) => {
      if (this.activePointerId === e.pointerId) {
        // 要素側の pointerup ハンドラの直後に解放する
        queueMicrotask(() => {
          if (this.activePointerId === e.pointerId) {
            this.activePointerId = null;
          }
        });
      }
    });
    window.addEventListener("blur", () => {
      this.activePointerId = null;
    });
  }

  // マルチタッチ最初の1本だけ受け付けるタップ登録（spec 2章）
  bindTap(el, onTap) {
    let pressedPointer = null;

    el.addEventListener("pointerdown", (e) => {
      if (e.button !== undefined && e.button !== 0 && e.pointerType === "mouse") return;
      if (this.activePointerId !== null && this.activePointerId !== e.pointerId) return;
      this.activePointerId = e.pointerId;
      pressedPointer = e.pointerId;
      el.classList.add("is-pressed");
    });

    const cancelPress = (e) => {
      if (pressedPointer === e.pointerId) {
        el.classList.remove("is-pressed");
        pressedPointer = null;
      }
    };

    el.addEventListener("pointercancel", cancelPress);
    el.addEventListener("pointerleave", cancelPress);

    el.addEventListener("pointerup", (e) => {
      if (pressedPointer !== e.pointerId || this.activePointerId !== e.pointerId) {
        return;
      }
      el.classList.remove("is-pressed");
      pressedPointer = null;
      this.activePointerId = null;
      this.lastPointerTapTime = performance.now();
      onTap(e);
    });

    // キーボード操作やプログラムからの click() 呼び出し用フォールバック
    el.addEventListener("click", (e) => {
      if (performance.now() - this.lastPointerTapTime < 250) return;
      onTap(e);
    });
  }

  _bindStaticButtons() {
    this.bindTap(this.btnStart, () => this.handlers.onStart());
    this.bindTap(this.btnBack, () => this.handlers.onBack());
    this.bindTap(this.btnSound, () => this.handlers.onToggleSound());
    this.bindTap(this.btnRoll, () => this.handlers.onRoll());
    this.bindTap(this.btnReplay, () => this.handlers.onReplay());
    this.bindTap(this.btnNext, () => this.handlers.onNext());
    this.bindTap(this.btnRestart, () => this.handlers.onRestart());
  }

  _buildLevelGrid() {
    this.levelGrid.innerHTML = "";
    this.levelButtons.clear();
    const cols = [322, 550, 778];
    const rows = [170, 354];

    LEVELS.forEach((lv, i) => {
      const btn = document.createElement("button");
      btn.className = "btn btn-orange btn-level";
      btn.dataset.testid = `btn-level-${lv.id}`;
      btn.setAttribute("aria-label", STRINGS.levelNumbers[i]);
      btn.style.left = `${cols[i % 3]}px`;
      btn.style.top = `${rows[Math.floor(i / 3)]}px`;

      const numSpan = document.createElement("span");
      numSpan.className = "level-num";
      numSpan.textContent = STRINGS.levelNumbers[i];
      btn.appendChild(numSpan);

      btn.appendChild(createLevelMotifSvg(lv.id));

      const badge = createFlowerBadgeSvg();
      badge.hidden = true;
      btn.appendChild(badge);

      this.bindTap(btn, () => this.handlers.onSelectLevel(lv.id));
      this.levelGrid.appendChild(btn);
      this.levelButtons.set(lv.id, { btn, badge });
    });
  }

  updateClearedBadges(clearedList) {
    const set = new Set(clearedList || []);
    for (const [id, entry] of this.levelButtons.entries()) {
      entry.badge.hidden = !set.has(id);
    }
  }

  updateSoundButton(enabled) {
    const on = Boolean(enabled);
    this.iconSoundOn.toggleAttribute("hidden", !on);
    this.iconSoundOff.toggleAttribute("hidden", on);
    this.btnSound.setAttribute("aria-pressed", String(on));
  }

  setScreen(screen) {
    if (this.trayHideTimer) {
      clearTimeout(this.trayHideTimer);
      this.trayHideTimer = null;
    }
    this.screenTitle.hidden = screen !== "title";
    this.screenSelect.hidden = screen !== "select";
    this.screenPlay.hidden = screen !== "play";
    this.screenEnding.hidden = screen !== "ending";

    if (screen === "title") {
      this.btnBack.hidden = true;
      this.btnSound.hidden = false;
    } else if (screen === "select") {
      this.btnBack.hidden = false;
      this.btnSound.hidden = false;
    } else if (screen === "ending") {
      this.btnBack.hidden = true;
      this.btnSound.hidden = false;
    }
    // play 画面の btnBack / btnSound は applyPlayPhase で制御する
  }

  setupLevel(level) {
    this.titleCardText.textContent = level.title;
    this.rollWasReady = false;

    // わくタップ用ボタンを生成
    this.slotLayer.innerHTML = "";
    this.slotButtons = [];
    level.slots.forEach((slot, idx) => {
      const r = slotRect(slot);
      const btn = document.createElement("button");
      btn.className = "slot-hit";
      btn.dataset.testid = `slot-${idx}`;
      btn.setAttribute("aria-label", STRINGS.questionMark);
      btn.style.left = `${r.x}px`;
      btn.style.top = `${r.y}px`;
      btn.style.width = `${r.w}px`;
      btn.style.height = `${r.h}px`;
      this.bindTap(btn, () => this.handlers.onTapSlot(idx));
      this.slotLayer.appendChild(btn);
      this.slotButtons.push(btn);
    });

    // 字トレイとタイルを生成（spec 3-1）
    const lay = trayLayout(level.tray.length);
    this.trayBase.style.left = `${lay.base.x}px`;
    this.trayBase.style.top = `${lay.base.y}px`;
    this.trayBase.style.width = `${lay.base.w}px`;
    this.trayBase.style.height = `${lay.base.h}px`;

    this.trayTiles.innerHTML = "";
    this.tileButtons.clear();

    level.tray.forEach((ch, idx) => {
      const box = lay.tiles[idx];
      const btn = document.createElement("button");
      btn.className = "btn btn-white btn-tile";
      btn.dataset.testid = `tile-${ch}`;
      btn.dataset.letter = ch;
      btn.setAttribute("aria-label", ch);
      btn.style.left = `${box.x}px`;
      btn.style.top = `${box.y}px`;

      const cv = document.createElement("canvas");
      drawLetterTileCanvas(cv, ch);
      btn.appendChild(cv);

      this.bindTap(btn, () => this.handlers.onTapTile(ch));
      this.trayTiles.appendChild(btn);
      this.tileButtons.set(ch, btn);
    });
  }

  // タイル押下時の 0.12 秒 0.92 倍アニメ（spec 4-1 の 2）
  animateTileTap(ch) {
    const btn = this.tileButtons.get(ch);
    if (!btn) return;
    btn.classList.remove("is-tapped");
    void btn.offsetWidth;
    btn.classList.add("is-tapped");
  }

  // 4回失敗時の正解タイル脈打ち更新（spec 4-5）
  updateHintPulse(pulseChar) {
    for (const [ch, btn] of this.tileButtons.entries()) {
      btn.classList.toggle("is-hint-pulse", ch === pulseChar);
    }
  }

  // ころがすボタンの灰/緑と緑化時の 1回はね（spec 3-1・7-1）
  updateRollReady(isReady, reducedMotion = false) {
    this.btnRoll.classList.toggle("btn-green", isReady);
    this.btnRoll.classList.toggle("btn-gray", !isReady);
    if (isReady && !this.rollWasReady && !reducedMotion) {
      this.btnRoll.classList.remove("is-pop");
      void this.btnRoll.offsetWidth;
      this.btnRoll.classList.add("is-pop");
    }
    this.rollWasReady = isReady;
  }

  // 題カードのフェード状態
  setTitleCardFading(isFading) {
    this.titleCard.classList.toggle("is-fading", isFading);
  }

  // visibleLayers(phase) に従って play 画面の全レイヤーを厳密に出し分ける（AC19・spec 3-1）
  applyPlayPhase(phase) {
    const v = visibleLayers(phase);
    if (this.trayHideTimer) {
      clearTimeout(this.trayHideTimer);
      this.trayHideTimer = null;
    }

    this.titleCard.hidden = !v.titleCard;
    if (!v.titleCard) {
      this.titleCard.classList.remove("is-fading");
    }

    this.btnBack.hidden = !v.navHud;
    this.btnSound.hidden = !v.navHud;
    if (this.hudShelf) {
      this.hudShelf.hidden = !v.course;
    }

    this.slotLayer.hidden = !v.course;
    this.slotLayer.classList.toggle("is-locked", !v.trayInteractive);
    for (const btn of this.slotButtons) {
      btn.tabIndex = v.trayInteractive ? 0 : -1;
      btn.setAttribute("aria-disabled", String(!v.trayInteractive));
    }
    for (const btn of this.tileButtons.values()) {
      btn.tabIndex = v.trayInteractive ? 0 : -1;
      btn.setAttribute("aria-disabled", String(!v.trayInteractive));
    }
    this.btnRoll.tabIndex = v.trayInteractive ? 0 : -1;
    this.btnRoll.setAttribute("aria-disabled", String(!v.trayInteractive));

    // トレイと ころがす
    if (phase === "goal") {
      // goalIn で 0.3 秒かけて 0 にして隠す（spec 3-1）
      this.trayGroup.classList.remove("is-dim");
      this.trayGroup.classList.add("is-hiding", "is-locked");
      this.trayHideTimer = setTimeout(() => {
        this.trayGroup.hidden = true;
        this.trayGroup.classList.remove("is-hiding");
      }, 300);
    } else if (!v.trayHud) {
      this.trayGroup.hidden = true;
      this.trayGroup.classList.remove("is-dim", "is-hiding");
      this.trayGroup.classList.add("is-locked");
    } else {
      this.trayGroup.hidden = false;
      this.trayGroup.classList.remove("is-hiding");
      this.trayGroup.classList.toggle("is-dim", v.trayOpacity < 1);
      this.trayGroup.classList.toggle("is-locked", !v.trayInteractive);
    }

    // クリア表示の2ボタン
    const wasClearHidden = this.clearGroup.hidden;
    this.clearGroup.hidden = !v.clearHud;
    if (v.clearHud && wasClearHidden) {
      this.clearGroup.classList.remove("is-entering");
      void this.clearGroup.offsetWidth;
      this.clearGroup.classList.add("is-entering");
    } else if (!v.clearHud) {
      this.clearGroup.classList.remove("is-entering");
    }
  }

  getFlyEndpoints(level, ch, slotIndex) {
    return {
      from: trayTileCenter(level.tray, ch),
      to: slotCenter(level.slots[slotIndex]),
    };
  }
}
