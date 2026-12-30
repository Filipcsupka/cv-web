import React from "react";
import { hydrateRoot } from "react-dom/client";
import { Root } from "./app";
import { gsap, ScrollTrigger, SplitText } from "./fx";

gsap.registerPlugin(ScrollTrigger, SplitText);
hydrateRoot(document.getElementById("root"), <Root lang={document.documentElement.lang} />);
