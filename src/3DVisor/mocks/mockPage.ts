// ARCHIVO GENERADO ENTERAMENTE CON IA para probar el servicio y el desglose de una página DOM


import type { DomElementData, PageSize } from '../../services/types';

export const mockPageSize: PageSize = { width: 1280, height: 800 };

export const mockPage: DomElementData = {
  id: "html",
  tag: "html",
  rect: { x: 0, y: 0, width: 1280, height: 800 },
  children: [
    {
      id: "body",
      tag: "body",
      rect: { x: 0, y: 0, width: 1280, height: 800 },
      children: [
        {
          id: "header",
          tag: "header",
          className: "site-header",
          rect: { x: 0, y: 0, width: 1280, height: 72 },
          children: [],
        },
        {
          id: "main",
          tag: "main",
          className: "main-content",
          rect: { x: 0, y: 72, width: 1280, height: 648 },
          children: [
            {
              id: "hero",
              tag: "section",
              className: "hero",
              rect: { x: 80, y: 112, width: 1120, height: 240 },
              children: [],
            },
            {
              id: "grid",
              tag: "section",
              className: "feature-grid",
              rect: { x: 80, y: 392, width: 1120, height: 288 },
              children: [
                {
                  id: "card-1",
                  tag: "article",
                  className: "feature-card",
                  rect: { x: 80, y: 392, width: 360, height: 288 },
                  children: [],
                },
                {
                  id: "card-2",
                  tag: "article",
                  className: "feature-card",
                  rect: { x: 460, y: 392, width: 360, height: 288 },
                  children: [],
                },
                {
                  id: "card-3",
                  tag: "article",
                  className: "feature-card",
                  rect: { x: 840, y: 392, width: 360, height: 288 },
                  children: [],
                },
              ],
            },
          ],
        },
        {
          id: "footer",
          tag: "footer",
          className: "site-footer",
          rect: { x: 0, y: 720, width: 1280, height: 80 },
          children: [],
        },
      ],
    },
  ],
};
