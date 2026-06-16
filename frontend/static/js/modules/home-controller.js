import apiClient from '../api/api-client.js';
import { safeFetch } from '../api/api-utils.js';
import { SECTION_IDS, TINY_TIPS } from '../config.js';
import * as domUtils from './dom-utils.js';
import * as renderer from './renderer.js';
import * as peopleRenderer from './people-renderer.js';
import { createNav } from './nav.js';
import * as scroll from './scroll.js';
import * as interactions from './interactions.js';

import * as episode from './episode.js';
import { createTrainBoard } from './train-board.js';
import { createStationClock } from './station-clock.js';

export function createHomeController() {
  const state = {
    episodeIndex: [],
    currentSlug: '',
    axisMeta: {},
  };

  const elements = {
    nextTrainBoard: null,
    membersList: null,
    eventsList: null,
    stationClock: null,
  };

  let trainBoard = null;
  let navController = null;

  const renderFunctions = {
    renderParagraphs: renderer.renderParagraphs,
    renderKeywords: (container, keywords) =>
      renderer.renderKeywords(container, keywords, (code) =>
        renderer.resolveAxisLabel(code, state.axisMeta)
      ),
    renderQA: renderer.renderQA,
    renderTimeline: renderer.renderTimeline,
    renderPrinciples: renderer.renderPrinciples,
    renderSupportActions: renderer.renderSupportActions,
  };

  const cacheDom = () => {
    elements.nextTrainBoard = domUtils.getElement('#nextTrainBoard');
    elements.membersList = domUtils.getElement('#membersList');
    elements.eventsList = domUtils.getElement('#eventsList');
    elements.stationClock = domUtils.getElement('#stationClock');
  };

  const setupNav = () => {
    navController = createNav({ sectionIds: SECTION_IDS });
  };

  const setupEventListeners = () => {
    scroll.bindBackToTop();
    scroll.startLiveClock();
    scroll.renderTinyTip(TINY_TIPS);
    setupNav();
    createStationClock(elements.stationClock);
    interactions.bindCardSpotlight();
    interactions.bindScrollProgress();
    interactions.bindStatCountUp();

    window.addEventListener('hashchange', handleHashChange);
  };

  const handleHashChange = async () => {
    const hashSlug = episode.parseHashEpisodeSlug(state.episodeIndex);
    if (hashSlug && hashSlug !== state.currentSlug) {
      await loadAndRenderEpisode(hashSlug, false);
    }
  };

  const loadMetadata = async () => {
    try {
      return await apiClient.getEpisodeIndex();
    } catch (error) {
      console.error('無法載入索引:', error);
      throw error;
    }
  };

  const loadAndRenderEpisode = async (slug, syncHash) => {
    const updatedSlug = await episode.selectEpisode(
      slug,
      syncHash,
      state.currentSlug,
      state.episodeIndex,
      apiClient,
      renderer.renderMainContent,
      domUtils.setTextById,
      () => {
        if (navController) {
          navController.closeMobileMenu();
        }
      },
      renderFunctions
    );

    state.currentSlug = updatedSlug;
  };

  const initTrainBoard = (stations) => {
    if (!elements.nextTrainBoard) {
      return;
    }

    trainBoard = createTrainBoard(elements.nextTrainBoard);
    trainBoard.setStations(stations);
    trainBoard.start();
  };

  const renderMembers = (members) => {
    peopleRenderer.renderMembers(
      elements.membersList,
      members,
      (code) => renderer.resolveAxisLabel(code, state.axisMeta)
    );
  };

  const renderEvents = (events) => {
    peopleRenderer.renderEvents(
      elements.eventsList,
      events,
      (code) => renderer.resolveAxisLabel(code, state.axisMeta)
    );
  };

  const init = async () => {
    try {
      cacheDom();
      setupEventListeners();

      const meta = await loadMetadata();
      state.episodeIndex = meta.episodes || [];
      state.axisMeta = meta.axes || {};

      const [members, events, stations] = await Promise.all([
        safeFetch(() => apiClient.getMembers(), [], '成員'),
        safeFetch(() => apiClient.getEvents(), [], '活動'),
        safeFetch(() => apiClient.getStations(), [], '車站資料'),
      ]);

      renderMembers(members);
      renderEvents(events);
      initTrainBoard(stations);

      const slug = episode.resolveInitialSlug(state.episodeIndex);
      if (slug) {
        await loadAndRenderEpisode(slug, false);
      }

      // 內容（含非同步渲染的 Q&A、路線圖、成員）都進 DOM 後才綁進場動畫
      interactions.revealOnScroll();
    } catch (err) {
      console.error('應用程序初始化錯誤:', err);
      domUtils.setTextById('episodeTitle', '載入失敗');
      domUtils.setTextById('siteQuote', '請稍後重新整理頁面。');
    } finally {
      scroll.hideLoader();
    }
  };

  return {
    init,
  };
}
