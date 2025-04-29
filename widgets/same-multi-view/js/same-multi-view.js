/*
    ioBroker.vis same-multi-view Widget-Set

    version: "0.0.1"

    Copyright 2025 gokturk413 gokturk413@gmail.com
*/
"use strict";

/* global $, vis, systemDictionary */

// add translations for edit mode
$.extend(
    true,
    systemDictionary,
    {
        "svg_text": {
            "en": "SVG Code",
            "de": "SVG Code",
            "ru": "SVG код",
            "pt": "Código SVG",
            "nl": "SVG Code",
            "fr": "Code SVG",
            "it": "Codice SVG",
            "es": "Código SVG",
            "pl": "Kod SVG",
            "uk": "SVG код",
            "zh-cn": "SVG代码"
        },
        "popup_width": {
            "en": "Popup Width",
            "de": "Popup-Breite",
            "ru": "Ширина всплывающего окна",
            "pt": "Largura do Popup",
            "nl": "Popup Breedte",
            "fr": "Largeur du Popup",
            "it": "Larghezza Popup",
            "es": "Ancho del Popup",
            "pl": "Szerokość Popup",
            "uk": "Ширина спливаючого вікна",
            "zh-cn": "弹窗宽度"
        },
        "popup_height": {
            "en": "Popup Height",
            "de": "Popup-Höhe",
            "ru": "Высота всплывающего окна",
            "pt": "Altura do Popup",
            "nl": "Popup Hoogte",
            "fr": "Hauteur du Popup",
            "it": "Altezza Popup",
            "es": "Altura del Popup",
            "pl": "Wysokość Popup",
            "uk": "Висота спливаючого вікна",
            "zh-cn": "弹窗高度"
        },
        "popup_title": {
            "en": "Popup Title",
            "de": "Popup-Titel",
            "ru": "Заголовок всплывающего окна",
            "pt": "Título do Popup",
            "nl": "Popup Titel",
            "fr": "Titre du Popup",
            "it": "Titolo Popup",
            "es": "Título del Popup",
            "pl": "Tytuł Popup",
            "uk": "Заголовок спливаючого вікна",
            "zh-cn": "弹窗标题"
        },
        "iframe_url": {
            "en": "iFrame URL",
            "de": "iFrame URL",
            "ru": "URL для iFrame",
            "pt": "URL do iFrame",
            "nl": "iFrame URL",
            "fr": "URL de l'iFrame",
            "it": "URL iFrame",
            "es": "URL del iFrame",
            "pl": "URL iFrame",
            "uk": "URL для iFrame",
            "zh-cn": "iFrame网址"
        }
    }
);

// this code can be placed directly in same-multi-view.html
vis.binds["same-multi-view"] = {
    version: "0.0.1",
    showVersion: function () {
        if (vis.binds["same-multi-view"].version) {
            console.log('Version same-multi-view: ' + vis.binds["same-multi-view"].version);
            vis.binds["same-multi-view"].version = null;
        }
    },
    OpenPopup: function(widgetId) {
        const data = vis.views[vis.activeView].widgets[widgetId].data;
        const $container = $('#iframe-container-' + widgetId);
        
        // Set size from widget properties
        const width = parseInt(data.popup_width) || 600;
        const height = parseInt(data.popup_height) || 400;
        
        // Calculate popup content height (total height minus header height)
        const contentHeight = height - 41; // 41px is header height
        
        // Set initial position
        const windowWidth = $(window).width();
        const windowHeight = $(window).height();
        
        $container.css({
            left: (windowWidth - width) / 2,
            top: (windowHeight - height) / 2,
            width: width + 'px',
            height: height + 'px'
        });

        // Set content height
        $container.find('.popup-content').css({
            height: contentHeight + 'px'
        });

        // Make container draggable if not already
        if (!$container.hasClass('ui-draggable')) {
            $container.draggable({
                handle: '.popup-header',
                containment: 'window'
            });
        }

        // Show the container
        $container.addClass('visible');
    },
    ClosePopup: function(widgetId) {
        const $container = $('#iframe-container-' + widgetId);
        $container.removeClass('visible');
    },
    createWidget: function (widgetID, view, data, style) {
        var $div = $('#' + widgetID);
        // if nothing found => wait
        if (!$div.length) {
            return setTimeout(function () {
                vis.binds["same-multi-view"].createWidget(widgetID, view, data, style);
            }, 100);
        }
    }
};

vis.binds["same-multi-view"].showVersion();