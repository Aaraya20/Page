import React, { useState, useEffect, useCallback, useRef } from "react";
import PageHero from "./PageHero";

const defaultNewsData = [
  {
    id: "numdib-abc-homey-2569",
    date: "15 \u0e18.\u0e04. 2569",
    timestampMs: new Date("2026-12-15T10:00:00").getTime(),
    category: "\u0e02\u0e48\u0e32\u0e27\u0e02\u0e2d\u0e07 ABC Homey",
    serviceType: "ABC Homey",
    badgeColor: "bg-[#0ea5e9]",
    author: "\u0e2d\u0e07\u0e04\u0e4c\u0e01\u0e32\u0e23\u0e1a\u0e23\u0e34\u0e2b\u0e32\u0e23\u0e2a\u0e48\u0e27\u0e19\u0e15\u0e33\u0e1a\u0e25\u0e19\u0e49\u0e33\u0e14\u0e34\u0e1a",
    tags: [
      "ABC Homey",
      "\u0e2d\u0e1a\u0e15.\u0e19\u0e49\u0e33\u0e14\u0e34\u0e1a",
      "\u0e21\u0e2b\u0e32\u0e27\u0e34\u0e17\u0e22\u0e32\u0e25\u0e31\u0e22\u0e40\u0e0a\u0e35\u0e22\u0e07\u0e43\u0e2b\u0e21\u0e48",
      "\u0e23\u0e30\u0e1a\u0e1a\u0e1b\u0e23\u0e30\u0e1b\u0e32",
      "AI OCR",
    ],
    title:
      "\u0e2d\u0e1a\u0e15.\u0e19\u0e49\u0e33\u0e14\u0e34\u0e1a \u0e23\u0e48\u0e27\u0e21\u0e01\u0e31\u0e1a \u0e04\u0e13\u0e30\u0e27\u0e34\u0e28\u0e27\u0e01\u0e23\u0e23\u0e21\u0e28\u0e32\u0e2a\u0e15\u0e23\u0e4c \u0e21\u0e2b\u0e32\u0e27\u0e34\u0e17\u0e22\u0e32\u0e25\u0e31\u0e22\u0e40\u0e0a\u0e35\u0e22\u0e07\u0e43\u0e2b\u0e21\u0e48 \u0e1e\u0e31\u0e12\u0e19\u0e32\u0e23\u0e30\u0e1a\u0e1a\u0e08\u0e31\u0e14\u0e40\u0e01\u0e47\u0e1a\u0e04\u0e48\u0e32\u0e19\u0e49\u0e33\u0e1b\u0e23\u0e30\u0e1b\u0e32\u0e14\u0e49\u0e27\u0e22 ABC Homey",
    content:
      "\u0e2d\u0e1a\u0e15.\u0e19\u0e49\u0e33\u0e14\u0e34\u0e1a \u0e23\u0e48\u0e27\u0e21\u0e01\u0e31\u0e1a \u0e04\u0e13\u0e30\u0e27\u0e34\u0e28\u0e27\u0e01\u0e23\u0e23\u0e21\u0e28\u0e32\u0e2a\u0e15\u0e23\u0e4c \u0e21\u0e2b\u0e32\u0e27\u0e34\u0e17\u0e22\u0e32\u0e25\u0e31\u0e22\u0e40\u0e0a\u0e35\u0e22\u0e07\u0e43\u0e2b\u0e21\u0e48 \u0e08\u0e31\u0e14\u0e1b\u0e23\u0e30\u0e0a\u0e38\u0e21\u0e0b\u0e31\u0e01\u0e0b\u0e49\u0e2d\u0e21\u0e04\u0e27\u0e32\u0e21\u0e40\u0e02\u0e49\u0e32\u0e43\u0e08\u0e43\u0e19\u0e01\u0e32\u0e23\u0e08\u0e31\u0e14\u0e17\u0e33\u0e1a\u0e31\u0e19\u0e17\u0e36\u0e01\u0e02\u0e49\u0e2d\u0e15\u0e01\u0e25\u0e07\u0e04\u0e27\u0e32\u0e21\u0e23\u0e48\u0e27\u0e21\u0e21\u0e37\u0e2d\u0e17\u0e32\u0e07\u0e27\u0e34\u0e0a\u0e32\u0e01\u0e32\u0e23 \u0e40\u0e1e\u0e37\u0e48\u0e2d\u0e1e\u0e31\u0e12\u0e19\u0e32\u0e01\u0e32\u0e23\u0e1a\u0e23\u0e34\u0e2b\u0e32\u0e23\u0e08\u0e31\u0e14\u0e01\u0e32\u0e23\u0e23\u0e30\u0e1a\u0e1a\u0e08\u0e31\u0e14\u0e40\u0e01\u0e47\u0e1a\u0e04\u0e48\u0e32\u0e19\u0e49\u0e33\u0e1b\u0e23\u0e30\u0e1b\u0e32\u0e02\u0e2d\u0e07\u0e2b\u0e21\u0e39\u0e48\u0e1a\u0e49\u0e32\u0e19\u0e43\u0e19\u0e15\u0e33\u0e1a\u0e25\u0e19\u0e49\u0e33\u0e14\u0e34\u0e1a \u0e42\u0e14\u0e22\u0e19\u0e33\u0e41\u0e2d\u0e1b\u0e1e\u0e25\u0e34\u0e40\u0e04\u0e0a\u0e31\u0e19 ABC Homey \u0e21\u0e32\u0e43\u0e0a\u0e49\u0e40\u0e1e\u0e37\u0e48\u0e2d\u0e40\u0e1e\u0e34\u0e48\u0e21\u0e04\u0e27\u0e32\u0e21\u0e17\u0e31\u0e19\u0e2a\u0e21\u0e31\u0e22 \u0e2a\u0e30\u0e14\u0e27\u0e01 \u0e41\u0e25\u0e30\u0e23\u0e27\u0e14\u0e40\u0e23\u0e47\u0e27\u0e43\u0e19\u0e01\u0e32\u0e23\u0e1a\u0e23\u0e34\u0e2b\u0e32\u0e23\u0e08\u0e31\u0e14\u0e01\u0e32\u0e23",
    image: `${import.meta.env.BASE_URL}Q2.webp`,
    blocks: [
      {
        type: "paragraph",
        text:
          "\u0e27\u0e31\u0e19\u0e17\u0e35\u0e48 15 \u0e18\u0e31\u0e19\u0e27\u0e32\u0e04\u0e21 \u0e1e.\u0e28. 2569 \u0e2d\u0e07\u0e04\u0e4c\u0e01\u0e32\u0e23\u0e1a\u0e23\u0e34\u0e2b\u0e32\u0e23\u0e2a\u0e48\u0e27\u0e19\u0e15\u0e33\u0e1a\u0e25\u0e19\u0e49\u0e33\u0e14\u0e34\u0e1a \u0e23\u0e48\u0e27\u0e21\u0e01\u0e31\u0e1a \u0e04\u0e13\u0e30\u0e27\u0e34\u0e28\u0e27\u0e01\u0e23\u0e23\u0e21\u0e28\u0e32\u0e2a\u0e15\u0e23\u0e4c \u0e21\u0e2b\u0e32\u0e27\u0e34\u0e17\u0e22\u0e32\u0e25\u0e31\u0e22\u0e40\u0e0a\u0e35\u0e22\u0e07\u0e43\u0e2b\u0e21\u0e48 \u0e08\u0e31\u0e14\u0e1b\u0e23\u0e30\u0e0a\u0e38\u0e21\u0e0b\u0e31\u0e01\u0e0b\u0e49\u0e2d\u0e21\u0e04\u0e27\u0e32\u0e21\u0e40\u0e02\u0e49\u0e32\u0e43\u0e08\u0e43\u0e19\u0e01\u0e32\u0e23\u0e08\u0e31\u0e14\u0e17\u0e33\u0e1a\u0e31\u0e19\u0e17\u0e36\u0e01\u0e02\u0e49\u0e2d\u0e15\u0e01\u0e25\u0e07\u0e04\u0e27\u0e32\u0e21\u0e23\u0e48\u0e27\u0e21\u0e21\u0e37\u0e2d\u0e17\u0e32\u0e07\u0e27\u0e34\u0e0a\u0e32\u0e01\u0e32\u0e23 \u0e40\u0e1e\u0e37\u0e48\u0e2d\u0e1e\u0e31\u0e12\u0e19\u0e32\u0e01\u0e32\u0e23\u0e1a\u0e23\u0e34\u0e2b\u0e32\u0e23\u0e08\u0e31\u0e14\u0e01\u0e32\u0e23\u0e23\u0e30\u0e1a\u0e1a\u0e08\u0e31\u0e14\u0e40\u0e01\u0e47\u0e1a\u0e04\u0e48\u0e32\u0e19\u0e49\u0e33\u0e1b\u0e23\u0e30\u0e1b\u0e32\u0e02\u0e2d\u0e07\u0e2b\u0e21\u0e39\u0e48\u0e1a\u0e49\u0e32\u0e19\u0e43\u0e19\u0e15\u0e33\u0e1a\u0e25\u0e19\u0e49\u0e33\u0e14\u0e34\u0e1a",
      },
      {
        type: "image",
        imageUrl: `${import.meta.env.BASE_URL}Q2.webp`,
        caption:
          "\u0e01\u0e32\u0e23\u0e1b\u0e23\u0e30\u0e0a\u0e38\u0e21\u0e2a\u0e20\u0e32\u0e2d\u0e07\u0e04\u0e4c\u0e01\u0e32\u0e23\u0e1a\u0e23\u0e34\u0e2b\u0e32\u0e23\u0e2a\u0e48\u0e27\u0e19\u0e15\u0e33\u0e1a\u0e25\u0e19\u0e49\u0e33\u0e14\u0e34\u0e1a \u0e40\u0e1e\u0e37\u0e48\u0e2d\u0e2b\u0e32\u0e23\u0e37\u0e2d\u0e41\u0e19\u0e27\u0e17\u0e32\u0e07\u0e04\u0e27\u0e32\u0e21\u0e23\u0e48\u0e27\u0e21\u0e21\u0e37\u0e2d\u0e43\u0e19\u0e01\u0e32\u0e23\u0e1e\u0e31\u0e12\u0e19\u0e32\u0e23\u0e30\u0e1a\u0e1a\u0e1a\u0e23\u0e34\u0e2b\u0e32\u0e23\u0e08\u0e31\u0e14\u0e01\u0e32\u0e23\u0e19\u0e49\u0e33\u0e1b\u0e23\u0e30\u0e1b\u0e32",
      },
      {
        type: "paragraph",
        text:
          "\u0e04\u0e27\u0e32\u0e21\u0e23\u0e48\u0e27\u0e21\u0e21\u0e37\u0e2d\u0e14\u0e31\u0e07\u0e01\u0e25\u0e48\u0e32\u0e27\u0e21\u0e35\u0e40\u0e1b\u0e49\u0e32\u0e2b\u0e21\u0e32\u0e22\u0e43\u0e19\u0e01\u0e32\u0e23\u0e19\u0e33\u0e41\u0e2d\u0e1b\u0e1e\u0e25\u0e34\u0e40\u0e04\u0e0a\u0e31\u0e19 ABC Homey \u0e42\u0e14\u0e22 \u0e1a\u0e23\u0e34\u0e29\u0e31\u0e17 \u0e14\u0e34\u0e40\u0e2d\u0e17\u0e1f\u0e25\u0e2d\u0e23\u0e4c \u0e08\u0e33\u0e01\u0e31\u0e14 \u0e0b\u0e36\u0e48\u0e07\u0e40\u0e1b\u0e47\u0e19 Spin-off \u0e08\u0e32\u0e01\u0e04\u0e13\u0e30\u0e27\u0e34\u0e28\u0e27\u0e01\u0e23\u0e23\u0e21\u0e28\u0e32\u0e2a\u0e15\u0e23\u0e4c \u0e21\u0e2b\u0e32\u0e27\u0e34\u0e17\u0e22\u0e32\u0e25\u0e31\u0e22\u0e40\u0e0a\u0e35\u0e22\u0e07\u0e43\u0e2b\u0e21\u0e48 \u0e21\u0e32\u0e43\u0e0a\u0e49\u0e43\u0e19\u0e01\u0e32\u0e23\u0e1a\u0e23\u0e34\u0e2b\u0e32\u0e23\u0e08\u0e31\u0e14\u0e01\u0e32\u0e23\u0e23\u0e30\u0e1a\u0e1a\u0e08\u0e31\u0e14\u0e40\u0e01\u0e47\u0e1a\u0e04\u0e48\u0e32\u0e19\u0e49\u0e33\u0e1b\u0e23\u0e30\u0e1b\u0e32\u0e02\u0e2d\u0e07\u0e2b\u0e21\u0e39\u0e48\u0e1a\u0e49\u0e32\u0e19\u0e43\u0e19\u0e15\u0e33\u0e1a\u0e25\u0e19\u0e49\u0e33\u0e14\u0e34\u0e1a",
      },
      {
        type: "image",
        imageUrl: `${import.meta.env.BASE_URL}Q3.webp`,
        caption:
          "\u0e15\u0e31\u0e27\u0e41\u0e17\u0e19\u0e2b\u0e19\u0e48\u0e27\u0e22\u0e07\u0e32\u0e19\u0e23\u0e48\u0e27\u0e21\u0e23\u0e31\u0e1a\u0e21\u0e2d\u0e1a\u0e2d\u0e38\u0e1b\u0e01\u0e23\u0e13\u0e4c\u0e2a\u0e33\u0e2b\u0e23\u0e31\u0e1a\u0e01\u0e32\u0e23\u0e14\u0e33\u0e40\u0e19\u0e34\u0e19\u0e07\u0e32\u0e19\u0e14\u0e49\u0e32\u0e19\u0e23\u0e30\u0e1a\u0e1a\u0e08\u0e31\u0e14\u0e40\u0e01\u0e47\u0e1a\u0e04\u0e48\u0e32\u0e19\u0e49\u0e33\u0e1b\u0e23\u0e30\u0e1b\u0e32",
      },
      {
        type: "paragraph",
        text:
          "\u0e23\u0e30\u0e1a\u0e1a ABC Homey \u0e08\u0e30\u0e0a\u0e48\u0e27\u0e22\u0e22\u0e01\u0e23\u0e30\u0e14\u0e31\u0e1a\u0e01\u0e32\u0e23\u0e17\u0e33\u0e07\u0e32\u0e19\u0e43\u0e2b\u0e49\u0e21\u0e35\u0e04\u0e27\u0e32\u0e21\u0e17\u0e31\u0e19\u0e2a\u0e21\u0e31\u0e22 \u0e2a\u0e30\u0e14\u0e27\u0e01 \u0e41\u0e25\u0e30\u0e23\u0e27\u0e14\u0e40\u0e23\u0e47\u0e27\u0e21\u0e32\u0e01\u0e02\u0e36\u0e49\u0e19 \u0e1e\u0e23\u0e49\u0e2d\u0e21\u0e2a\u0e19\u0e31\u0e1a\u0e2a\u0e19\u0e38\u0e19\u0e01\u0e32\u0e23\u0e1a\u0e39\u0e23\u0e13\u0e32\u0e01\u0e32\u0e23\u0e02\u0e49\u0e2d\u0e21\u0e39\u0e25\u0e23\u0e48\u0e27\u0e21\u0e01\u0e31\u0e1a\u0e01\u0e32\u0e23\u0e1a\u0e23\u0e34\u0e2b\u0e32\u0e23\u0e08\u0e31\u0e14\u0e01\u0e32\u0e23\u0e23\u0e30\u0e1a\u0e1a\u0e1b\u0e23\u0e30\u0e1b\u0e32\u0e02\u0e19\u0e32\u0e14\u0e43\u0e2b\u0e0d\u0e48\u0e02\u0e2d\u0e07\u0e2d\u0e07\u0e04\u0e4c\u0e01\u0e32\u0e23\u0e1a\u0e23\u0e34\u0e2b\u0e32\u0e23\u0e2a\u0e48\u0e27\u0e19\u0e15\u0e33\u0e1a\u0e25\u0e19\u0e49\u0e33\u0e14\u0e34\u0e1a",
      },
      {
        type: "image",
        imageUrl: `${import.meta.env.BASE_URL}Q4.webp`,
        caption:
          "\u0e1e\u0e37\u0e49\u0e19\u0e17\u0e35\u0e48\u0e23\u0e30\u0e1a\u0e1a\u0e1b\u0e23\u0e30\u0e1b\u0e32\u0e02\u0e2d\u0e07\u0e2d\u0e07\u0e04\u0e4c\u0e01\u0e32\u0e23\u0e1a\u0e23\u0e34\u0e2b\u0e32\u0e23\u0e2a\u0e48\u0e27\u0e19\u0e15\u0e33\u0e1a\u0e25\u0e19\u0e49\u0e33\u0e14\u0e34\u0e1a \u0e08\u0e31\u0e07\u0e2b\u0e27\u0e31\u0e14\u0e25\u0e33\u0e1e\u0e39\u0e19",
      },
      {
        type: "image",
        imageUrl: `${import.meta.env.BASE_URL}Q5.webp`,
        caption:
          "\u0e01\u0e32\u0e23\u0e25\u0e07\u0e1e\u0e37\u0e49\u0e19\u0e17\u0e35\u0e48\u0e2a\u0e33\u0e23\u0e27\u0e08\u0e23\u0e30\u0e1a\u0e1a\u0e1b\u0e23\u0e30\u0e1b\u0e32 \u0e40\u0e1e\u0e37\u0e48\u0e2d\u0e40\u0e15\u0e23\u0e35\u0e22\u0e21\u0e04\u0e27\u0e32\u0e21\u0e1e\u0e23\u0e49\u0e2d\u0e21\u0e2a\u0e33\u0e2b\u0e23\u0e31\u0e1a\u0e01\u0e32\u0e23\u0e1e\u0e31\u0e12\u0e19\u0e32\u0e23\u0e30\u0e1a\u0e1a\u0e1a\u0e23\u0e34\u0e2b\u0e32\u0e23\u0e08\u0e31\u0e14\u0e01\u0e32\u0e23",
      },
      {
        type: "paragraph",
        text:
          "\u0e01\u0e32\u0e23\u0e1b\u0e23\u0e30\u0e0a\u0e38\u0e21\u0e08\u0e31\u0e14\u0e02\u0e36\u0e49\u0e19\u0e43\u0e19\u0e27\u0e32\u0e23\u0e30\u0e01\u0e32\u0e23\u0e1b\u0e23\u0e30\u0e0a\u0e38\u0e21\u0e2a\u0e20\u0e32\u0e2d\u0e07\u0e04\u0e4c\u0e01\u0e32\u0e23\u0e1a\u0e23\u0e34\u0e2b\u0e32\u0e23\u0e2a\u0e48\u0e27\u0e19\u0e15\u0e33\u0e1a\u0e25\u0e19\u0e49\u0e33\u0e14\u0e34\u0e1a \u0e2a\u0e21\u0e31\u0e22\u0e27\u0e34\u0e2a\u0e32\u0e21\u0e31\u0e0d \u0e17\u0e35\u0e48 3/2569 \u0e04\u0e23\u0e31\u0e49\u0e07\u0e17\u0e35\u0e48 2 \u0e13 \u0e2b\u0e49\u0e2d\u0e07\u0e1b\u0e23\u0e30\u0e0a\u0e38\u0e21\u0e19\u0e49\u0e33\u0e2e\u0e48\u0e2d\u0e07 \u0e2d\u0e1a\u0e15.\u0e19\u0e49\u0e33\u0e14\u0e34\u0e1a \u0e2d\u0e33\u0e40\u0e20\u0e2d\u0e1b\u0e48\u0e32\u0e0b\u0e32\u0e07 \u0e08\u0e31\u0e07\u0e2b\u0e27\u0e31\u0e14\u0e25\u0e33\u0e1e\u0e39\u0e19",
      },
      {
        type: "paragraph",
        text:
          "\u0e01\u0e32\u0e23\u0e1b\u0e23\u0e30\u0e22\u0e38\u0e01\u0e15\u0e4c\u0e43\u0e0a\u0e49 ABC Homey \u0e43\u0e19\u0e04\u0e23\u0e31\u0e49\u0e07\u0e19\u0e35\u0e49\u0e40\u0e1b\u0e47\u0e19\u0e2d\u0e35\u0e01\u0e2b\u0e19\u0e36\u0e48\u0e07\u0e41\u0e19\u0e27\u0e17\u0e32\u0e07\u0e43\u0e19\u0e01\u0e32\u0e23\u0e19\u0e33\u0e40\u0e17\u0e04\u0e42\u0e19\u0e42\u0e25\u0e22\u0e35\u0e14\u0e34\u0e08\u0e34\u0e17\u0e31\u0e25\u0e41\u0e25\u0e30 AI \u0e21\u0e32\u0e0a\u0e48\u0e27\u0e22\u0e40\u0e1e\u0e34\u0e48\u0e21\u0e1b\u0e23\u0e30\u0e2a\u0e34\u0e17\u0e18\u0e34\u0e20\u0e32\u0e1e\u0e01\u0e32\u0e23\u0e1a\u0e23\u0e34\u0e2b\u0e32\u0e23\u0e08\u0e31\u0e14\u0e01\u0e32\u0e23\u0e23\u0e30\u0e1a\u0e1a\u0e19\u0e49\u0e33\u0e1b\u0e23\u0e30\u0e1b\u0e32\u0e0a\u0e38\u0e21\u0e0a\u0e19 \u0e15\u0e31\u0e49\u0e07\u0e41\u0e15\u0e48\u0e01\u0e32\u0e23\u0e08\u0e14\u0e21\u0e34\u0e40\u0e15\u0e2d\u0e23\u0e4c \u0e01\u0e32\u0e23\u0e08\u0e31\u0e14\u0e40\u0e01\u0e47\u0e1a\u0e02\u0e49\u0e2d\u0e21\u0e39\u0e25 \u0e44\u0e1b\u0e08\u0e19\u0e16\u0e36\u0e07\u0e01\u0e32\u0e23\u0e08\u0e31\u0e14\u0e17\u0e33\u0e02\u0e49\u0e2d\u0e21\u0e39\u0e25\u0e2a\u0e33\u0e2b\u0e23\u0e31\u0e1a\u0e01\u0e32\u0e23\u0e40\u0e23\u0e35\u0e22\u0e01\u0e40\u0e01\u0e47\u0e1a\u0e04\u0e48\u0e32\u0e19\u0e49\u0e33\u0e2d\u0e22\u0e48\u0e32\u0e07\u0e40\u0e1b\u0e47\u0e19\u0e23\u0e30\u0e1a\u0e1a",
      },
    ],
  },
];

function getSortedAllNews() {
  return [...defaultNewsData];
}

// \u0e15\u0e31\u0e14\u0e40\u0e19\u0e37\u0e49\u0e2d\u0e2b\u0e32\u0e02\u0e48\u0e32\u0e27\u0e43\u0e2b\u0e49\u0e22\u0e32\u0e27\u0e1e\u0e2d\u0e14\u0e35\u0e1b\u0e23\u0e30\u0e21\u0e32\u0e13 3 \u0e1a\u0e23\u0e23\u0e17\u0e31\u0e14 \u0e41\u0e25\u0e49\u0e27\u0e25\u0e07\u0e17\u0e49\u0e32\u0e22\u0e14\u0e49\u0e27\u0e22 ... \u0e40\u0e2a\u0e21\u0e2d
function getNewsSnippet(item, maxChars = 112) {
  let rawText = "";

  if (Array.isArray(item.blocks) && item.blocks.length > 0) {
    rawText = item.blocks
      .filter((b) => b.type !== "image")
      .map((b) => b.text || b.text_th || "")
      .join(" ");
  }

  if (!rawText) {
    rawText = item.content || item.summary || "";
  }

  const normalized = rawText.replace(/\s+/g, " ").trim();
  if (!normalized) return "";

  if (normalized.length <= maxChars) {
    return `${normalized}...`;
  }

  let cut = normalized.slice(0, maxChars).trimEnd();
  const lastSpace = cut.lastIndexOf(" ");
  if (lastSpace > maxChars - 22) {
    cut = cut.slice(0, lastSpace).trimEnd();
  }

  return `${cut}...`;
}

function AnimatedNewsCard({ item, index, onOpenNewsDetail }) {
  const cardRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });
    setTilt({
      rotateY: ((x - rect.width / 2) / (rect.width / 2)) * 3.5,
      rotateX: -((y - rect.height / 2) / (rect.height / 2)) * 3.5,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const view = item;

  const isHomey = item.serviceType === "ABC Homey";
  const accentColor = isHomey ? "#0ea5e9" : "#730f1b";
  const categoryLabel =
    view.category ||
    (isHomey ? "\u0e02\u0e48\u0e32\u0e27\u0e02\u0e2d\u0e07 ABC Homey" : "\u0e02\u0e48\u0e32\u0e27\u0e02\u0e2d\u0e07\u0e1a\u0e23\u0e34\u0e29\u0e31\u0e17");
  const borderHoverClass = isHomey
    ? "hover:border-[#0ea5e9]/60"
    : "hover:border-[#730f1b]/50";
  const titleHoverClass = isHomey
    ? "group-hover:text-[#0284c7]"
    : "group-hover:text-[#730f1b]";
  const buttonHoverClass = isHomey
    ? "hover:border-[#0ea5e9] hover:bg-[#0ea5e9] hover:text-white"
    : "hover:border-[#730f1b] hover:bg-[#730f1b] hover:text-white";
  const shadowStyle = isHovered
    ? isHomey
      ? "0 18px 36px -14px rgba(14, 165, 233, 0.25)"
      : "0 18px 36px -14px rgba(115, 15, 27, 0.2)"
    : undefined;
  const spotlightGradient = isHomey
    ? `radial-gradient(320px circle at ${mousePos.x}% ${mousePos.y}%, rgba(14, 165, 233, 0.12), transparent 70%)`
    : `radial-gradient(320px circle at ${mousePos.x}% ${mousePos.y}%, rgba(115, 15, 27, 0.08), transparent 70%)`;

  const snippet = getNewsSnippet(view, 112);

  return (
    <article
      ref={cardRef}
      onClick={() => {
        if (onOpenNewsDetail) onOpenNewsDetail(item);
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transitionDelay: visible ? `${(index % 3) * 120}ms` : "0ms",
        transform: visible
          ? `perspective(950px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateY(${
              isHovered ? "-6px" : "0px"
            })`
          : "translateY(28px)",
        boxShadow: shadowStyle,
      }}
      className={`group relative overflow-hidden bg-white rounded-2xl border border-neutral-200 ${borderHoverClass} flex flex-col cursor-pointer transition-all duration-500 ease-out shadow-sm min-w-0 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* \u0e41\u0e2a\u0e07 Spotlight \u0e15\u0e32\u0e21\u0e15\u0e33\u0e41\u0e2b\u0e19\u0e48\u0e07\u0e40\u0e21\u0e32\u0e2a\u0e4c */}
      <div
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: spotlightGradient,
        }}
      />

      {/* \u0e41\u0e16\u0e1a\u0e2a\u0e35\u0e14\u0e49\u0e32\u0e19\u0e1a\u0e19\u0e40\u0e21\u0e37\u0e48\u0e2d Hover */}
      <div
        className="absolute top-0 left-0 z-30 h-1 w-0 group-hover:w-full transition-all duration-500 ease-out"
        style={{ backgroundColor: accentColor }}
      />

      {/* \u0e20\u0e32\u0e1e\u0e1b\u0e01\u0e14\u0e49\u0e32\u0e19\u0e1a\u0e19 */}
      <div className="aspect-[16/10] w-full overflow-hidden bg-neutral-100 relative">
        <img
          alt={view.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          src={
            item.image ||
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCys9odccDrQVJkktuPnh5t5YxC8mHfgkWLJs6xpd7MO393D_ypSYzBHH4X8MY20H_8yUdgoGZXMBXJ6nvZsELS4oxI_T2pVK7tr18TcTCPqw-gvSUQplHIHS01z9F-w7oS3YQGPPA3UQXp_6UkCvNbuGvSoKK-n2bXooJS0m0ixYOn6IYX4K9asAQwv0bbgqki57X1XDRzsznEumEV91IYhfAOT0QJZoeZIMM-1kQ"
          }
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = isHomey ? "/A5.jpg" : "/A1.png";
          }}
        />
      </div>

      {/* \u0e40\u0e19\u0e37\u0e49\u0e2d\u0e2b\u0e32\u0e43\u0e19\u0e01\u0e32\u0e23\u0e4c\u0e14 */}
      <div className="p-5 sm:p-6 flex flex-col flex-grow justify-between min-w-0">
        <div className="min-w-0">
          <h2
            className={`text-lg sm:text-xl font-bold text-[#1e293b] ${titleHoverClass} transition-colors mb-3 leading-snug break-words [overflow-wrap:anywhere]`}
          >
            {view.title}
          </h2>

          {/* \u0e41\u0e16\u0e27\u0e44\u0e2d\u0e04\u0e2d\u0e19\u0e1b\u0e0f\u0e34\u0e17\u0e34\u0e19 + \u0e27\u0e31\u0e19\u0e17\u0e35\u0e48 \u0e41\u0e25\u0e30 \u0e44\u0e2d\u0e04\u0e2d\u0e19\u0e42\u0e1f\u0e25\u0e40\u0e14\u0e2d\u0e23\u0e4c + \u0e2b\u0e21\u0e27\u0e14\u0e2b\u0e21\u0e39\u0e48 */}
          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-500 mb-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[17px] text-slate-400">
                calendar_today
              </span>
              <span>{view.date}</span>
            </span>

            <span className="inline-flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[17px] text-slate-400">
                folder
              </span>
              <span>{categoryLabel}</span>
            </span>
          </div>

          {/* \u0e40\u0e19\u0e37\u0e49\u0e2d\u0e2b\u0e32\u0e02\u0e48\u0e32\u0e27\u0e40\u0e25\u0e47\u0e01\u0e19\u0e49\u0e2d\u0e22\u0e41\u0e25\u0e49\u0e27\u0e15\u0e48\u0e2d\u0e17\u0e49\u0e32\u0e22\u0e14\u0e49\u0e27\u0e22 ... */}
          <p className="text-slate-700 text-sm sm:text-[15px] leading-[1.6] mb-6 break-words [overflow-wrap:anywhere]">
            {snippet}
          </p>
        </div>

        {/* \u0e1b\u0e38\u0e48\u0e21 Read More \u0e01\u0e23\u0e2d\u0e1a\u0e2a\u0e35\u0e48\u0e40\u0e2b\u0e25\u0e35\u0e48\u0e22\u0e21\u0e21\u0e38\u0e21\u0e21\u0e19\u0e14\u0e49\u0e32\u0e19\u0e02\u0e27\u0e32\u0e25\u0e48\u0e32\u0e07 */}
        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (onOpenNewsDetail) onOpenNewsDetail(item);
            }}
            className={`px-5 py-2 rounded-lg border border-neutral-300 bg-white text-neutral-800 text-sm font-medium transition-colors cursor-pointer ${buttonHoverClass}`}
          >
            {"\u0e2d\u0e48\u0e32\u0e19\u0e40\u0e1e\u0e34\u0e48\u0e21\u0e40\u0e15\u0e34\u0e21"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default function NewsPage({ onOpenNewsDetail }) {
  const [articles, setArticles] = useState(() => getSortedAllNews());
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(false);
  const filterDropdownRef = useRef(null);

  const refreshArticles = useCallback(() => {
    setArticles(getSortedAllNews());
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setHeaderVisible(true), 60);
    window.addEventListener("the8thfloor_news_updated", refreshArticles);
    window.addEventListener("storage", refreshArticles);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("the8thfloor_news_updated", refreshArticles);
      window.removeEventListener("storage", refreshArticles);
    };
  }, [refreshArticles]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        filterDropdownRef.current &&
        !filterDropdownRef.current.contains(e.target)
      ) {
        setIsFilterOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filterOptions = [
    {
      value: "all",
      label: `\u0e17\u0e31\u0e49\u0e07\u0e2b\u0e21\u0e14 (${articles.length})`,
      dotColor: "#171717",
    },
    {
      value: "homey",
      label: "\u0e02\u0e48\u0e32\u0e27\u0e02\u0e2d\u0e07 ABC Homey",
      dotColor: "#0ea5e9",
    },
    {
      value: "company",
      label: "\u0e02\u0e48\u0e32\u0e27\u0e02\u0e2d\u0e07\u0e1a\u0e23\u0e34\u0e29\u0e31\u0e17",
      dotColor: "#730f1b",
    },
  ];

  const activeFilterOption =
    filterOptions.find((opt) => opt.value === selectedFilter) ||
    filterOptions[0];

  const filteredArticles = articles.filter((item) => {
    const isHomey = item.serviceType === "ABC Homey";
    if (selectedFilter === "homey") return isHomey;
    if (selectedFilter === "company") return !isHomey;
    return true;
  });

  return (
    <main className="relative overflow-hidden w-full bg-[#FAFAFA] min-h-[calc(100vh-80px)]">
      <PageHero
        badge="NEWS & UPDATES"
        title={"\u0e02\u0e48\u0e32\u0e27\u0e2a\u0e32\u0e23\u0e41\u0e25\u0e30\u0e1a\u0e17\u0e04\u0e27\u0e32\u0e21"}
        description={"\u0e15\u0e34\u0e14\u0e15\u0e32\u0e21\u0e02\u0e48\u0e32\u0e27\u0e2a\u0e32\u0e23 \u0e01\u0e34\u0e08\u0e01\u0e23\u0e23\u0e21 \u0e01\u0e32\u0e23\u0e25\u0e07\u0e1e\u0e37\u0e49\u0e19\u0e17\u0e35\u0e48 \u0e41\u0e25\u0e30\u0e1a\u0e17\u0e04\u0e27\u0e32\u0e21\u0e17\u0e35\u0e48\u0e40\u0e01\u0e35\u0e48\u0e22\u0e27\u0e02\u0e49\u0e2d\u0e07\u0e01\u0e31\u0e1a ABC Homey \u0e23\u0e27\u0e21\u0e16\u0e36\u0e07\u0e04\u0e27\u0e32\u0e21\u0e40\u0e04\u0e25\u0e37\u0e48\u0e2d\u0e19\u0e44\u0e2b\u0e27\u0e14\u0e49\u0e32\u0e19\u0e01\u0e32\u0e23\u0e1e\u0e31\u0e12\u0e19\u0e32\u0e40\u0e17\u0e04\u0e42\u0e19\u0e42\u0e25\u0e22\u0e35\u0e2a\u0e33\u0e2b\u0e23\u0e31\u0e1a\u0e01\u0e32\u0e23\u0e1a\u0e23\u0e34\u0e2b\u0e32\u0e23\u0e08\u0e31\u0e14\u0e01\u0e32\u0e23\u0e23\u0e30\u0e1a\u0e1a\u0e1b\u0e23\u0e30\u0e1b\u0e32\u0e2b\u0e21\u0e39\u0e48\u0e1a\u0e49\u0e32\u0e19"}
      />
      <style>{`
        @keyframes floatNewsBg {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(16px, -20px, 0) scale(1.05); }
        }
        .animate-float-news-bg {
          animation: floatNewsBg 10s ease-in-out infinite;
        }
      `}</style>

      {/* \u0e41\u0e2a\u0e07\u0e40\u0e23\u0e37\u0e2d\u0e07\u0e1e\u0e37\u0e49\u0e19\u0e2b\u0e25\u0e31\u0e07\u0e41\u0e1a\u0e1a\u0e19\u0e38\u0e48\u0e21\u0e19\u0e27\u0e25 */}
      <div className="pointer-events-none absolute top-24 -right-24 w-96 h-96 rounded-full bg-rose-100/50 blur-3xl animate-float-news-bg" />
      <div className="pointer-events-none absolute top-80 -left-24 w-80 h-80 rounded-full bg-sky-100/50 blur-3xl animate-float-news-bg" />

      <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div
          className={`relative z-30 flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-10 transition-all duration-700 ease-out ${
            headerVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4"
          }`}
        >
          <div>
            <h1 className="text-2xl sm:text-4xl font-bold text-neutral-900 tracking-tight">
              {"\u0e02\u0e48\u0e32\u0e27\u0e2a\u0e32\u0e23"}
            </h1>
          </div>

          {/* \u0e15\u0e31\u0e27\u0e01\u0e23\u0e2d\u0e07\u0e2b\u0e21\u0e27\u0e14\u0e2b\u0e21\u0e39\u0e48\u0e41\u0e1a\u0e1a Dropdown */}
          <div className="relative inline-block z-30" ref={filterDropdownRef}>
            <button
              type="button"
              onClick={() => setIsFilterOpen((prev) => !prev)}
              aria-expanded={isFilterOpen}
              aria-haspopup="listbox"
              className="min-w-[200px] h-10 px-4 rounded-xl bg-white hover:bg-neutral-50 border border-neutral-200 shadow-xs text-xs sm:text-sm font-semibold text-neutral-800 flex items-center justify-between gap-3 transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2 truncate">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: activeFilterOption.dotColor }}
                />
                <span className="truncate">{activeFilterOption.label}</span>
              </span>
              <span
                className={`material-symbols-outlined text-[18px] text-neutral-500 transition-transform duration-200 ${
                  isFilterOpen ? "rotate-180" : ""
                }`}
              >
                expand_more
              </span>
            </button>

            {isFilterOpen && (
              <div
                role="listbox"
                className="absolute left-0 md:left-auto md:right-0 mt-1.5 w-full min-w-[220px] bg-white rounded-xl shadow-lg border border-neutral-200 py-1.5 z-50"
              >
                {filterOptions.map((opt) => {
                  const isActive = selectedFilter === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onClick={() => {
                        setSelectedFilter(opt.value);
                        setIsFilterOpen(false);
                      }}
                      className={`w-full px-3.5 py-2.5 text-left text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        isActive
                          ? "bg-neutral-100 text-neutral-900 font-semibold"
                          : "text-neutral-700 hover:bg-neutral-50"
                      }`}
                    >
                      <span className="flex items-center gap-2 truncate">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: opt.dotColor }}
                        />
                        <span className="truncate">{opt.label}</span>
                      </span>
                      {isActive && (
                        <span className="material-symbols-outlined text-[16px] text-neutral-900 shrink-0">
                          check
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-7">
          {filteredArticles.map((item, idx) => (
            <AnimatedNewsCard
              key={item.id || idx}
              item={item}
              index={idx}
              onOpenNewsDetail={onOpenNewsDetail}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
