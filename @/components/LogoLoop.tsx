import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

export type TextLoopItem = {
  text: string;
  href?: string;
  ariaLabel?: string;
};

export interface TextLoopProps {
  items: TextLoopItem[];
  speed?: number;
  direction?: "left" | "right" | "up" | "down";
  width?: number | string;
  fontSize?: number;
  gap?: number;
  pauseOnHover?: boolean;
  hoverSpeed?: number;
  fadeOut?: boolean;
  fadeOutColor?: string;
  scaleOnHover?: boolean;
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}

const ANIMATION_CONFIG = {
  SMOOTH_TAU: 0.25,
  MIN_COPIES: 3,
  COPY_HEADROOM: 3,
} as const;

const toCssLength = (
  value?: number | string
): string | undefined => {
  if (typeof value === "number") {
    return `${value}px`;
  }

  return value;
};

const cx = (
  ...parts: Array<
    string | false | null | undefined
  >
) => parts.filter(Boolean).join(" ");

/* ========================================================= */
/* Resize Observer */
/* ========================================================= */

const useResizeObserver = (
  callback: () => void,
  elements: Array<
    React.RefObject<Element | null>
  >,
  dependencies: React.DependencyList
) => {
  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    if (!window.ResizeObserver) {
      const handleResize = () => {
        callback();
      };

      window.addEventListener(
        "resize",
        handleResize
      );

      callback();

      return () => {
        window.removeEventListener(
          "resize",
          handleResize
        );
      };
    }

    const observers = elements.map((ref) => {
      if (!ref.current) {
        return null;
      }

      const observer = new ResizeObserver(
        callback
      );

      observer.observe(ref.current);

      return observer;
    });

    callback();

    return () => {
      observers.forEach((observer) => {
        observer?.disconnect();
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);
};

/* ========================================================= */
/* Animation Loop */
/* ========================================================= */

const useAnimationLoop = (
  trackRef: React.RefObject<
    HTMLDivElement | null
  >,
  targetVelocity: number,
  seqWidth: number,
  seqHeight: number,
  isHovered: boolean,
  hoverSpeed: number | undefined,
  isVertical: boolean
) => {
  const rafRef =
    useRef<number | null>(null);

  const lastTimestampRef =
    useRef<number | null>(null);

  const offsetRef =
    useRef(0);

  const velocityRef =
    useRef(0);

  useEffect(() => {
    const track = trackRef.current;

    if (!track) {
      return;
    }

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window
        .matchMedia(
          "(prefers-reduced-motion: reduce)"
        )
        .matches;

    const sequenceSize = isVertical
      ? seqHeight
      : seqWidth;

    if (sequenceSize > 0) {
      offsetRef.current =
        ((offsetRef.current %
          sequenceSize) +
          sequenceSize) %
        sequenceSize;

      const transformValue =
        isVertical
          ? `translate3d(0, ${-offsetRef.current}px, 0)`
          : `translate3d(${-offsetRef.current}px, 0, 0)`;

      track.style.transform =
        transformValue;
    }

    if (prefersReducedMotion) {
      track.style.transform =
        "translate3d(0, 0, 0)";

      return () => {
        lastTimestampRef.current =
          null;
      };
    }

    const animate = (
      timestamp: number
    ) => {
      if (
        lastTimestampRef.current ===
        null
      ) {
        lastTimestampRef.current =
          timestamp;
      }

      const deltaTime =
        Math.max(
          0,
          timestamp -
            lastTimestampRef.current
        ) / 1000;

      lastTimestampRef.current =
        timestamp;

      const target =
        isHovered &&
        hoverSpeed !== undefined
          ? hoverSpeed
          : targetVelocity;

      const easingFactor =
        1 -
        Math.exp(
          -deltaTime /
            ANIMATION_CONFIG.SMOOTH_TAU
        );

      velocityRef.current +=
        (target -
          velocityRef.current) *
        easingFactor;

      if (sequenceSize > 0) {
        let nextOffset =
          offsetRef.current +
          velocityRef.current *
            deltaTime;

        nextOffset =
          ((nextOffset %
            sequenceSize) +
            sequenceSize) %
          sequenceSize;

        offsetRef.current =
          nextOffset;

        const transformValue =
          isVertical
            ? `translate3d(0, ${-offsetRef.current}px, 0)`
            : `translate3d(${-offsetRef.current}px, 0, 0)`;

        track.style.transform =
          transformValue;
      }

      rafRef.current =
        requestAnimationFrame(
          animate
        );
    };

    rafRef.current =
      requestAnimationFrame(animate);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(
          rafRef.current
        );

        rafRef.current = null;
      }

      lastTimestampRef.current =
        null;
    };
  }, [
    trackRef,
    targetVelocity,
    seqWidth,
    seqHeight,
    isHovered,
    hoverSpeed,
    isVertical,
  ]);
};

/* ========================================================= */
/* Text Loop Component */
/* ========================================================= */

const TextLoop = React.memo<TextLoopProps>(
  ({
    items,
    speed = 60,
    direction = "left",
    width = "100%",
    fontSize = 16,
    gap = 48,
    pauseOnHover,
    hoverSpeed,
    fadeOut = false,
    fadeOutColor,
    scaleOnHover = false,
    ariaLabel = "Text loop",
    className,
    style,
  }) => {
    const containerRef =
      useRef<HTMLDivElement>(null);

    const trackRef =
      useRef<HTMLDivElement>(null);

    const sequenceRef =
      useRef<HTMLUListElement>(null);

    const [sequenceWidth, setSequenceWidth] =
      useState(0);

    const [sequenceHeight, setSequenceHeight] =
      useState(0);

    const [copyCount, setCopyCount] =
      useState<number>(
        ANIMATION_CONFIG.MIN_COPIES
      );

    const [isHovered, setIsHovered] =
      useState(false);

    const isVertical =
      direction === "up" ||
      direction === "down";

    /* ===================================================== */
    /* Hover Speed */
    /* ===================================================== */

    const effectiveHoverSpeed =
      useMemo(() => {
        if (hoverSpeed !== undefined) {
          return hoverSpeed;
        }

        if (pauseOnHover) {
          return 0;
        }

        return undefined;
      }, [
        hoverSpeed,
        pauseOnHover,
      ]);

    /* ===================================================== */
    /* Velocity */
    /* ===================================================== */

    const targetVelocity =
      useMemo(() => {
        const magnitude =
          Math.abs(speed);

        const directionMultiplier = isVertical
          ? (direction === "up" ? 1 : -1)
          : (direction === "left" ? 1 : -1);

        const speedMultiplier =
          speed < 0 ? -1 : 1;

        return (
          magnitude *
          directionMultiplier *
          speedMultiplier
        );
      }, [
        speed,
        direction,
        isVertical,
      ]);

    /* ===================================================== */
    /* Update Dimensions */
    /* ===================================================== */

    const updateDimensions =
      useCallback(() => {
        const container =
          containerRef.current;

        const sequence =
          sequenceRef.current;

        if (!container || !sequence) {
          return;
        }

        const containerWidth =
          container.clientWidth;

        const sequenceRect =
          sequence.getBoundingClientRect();

        const currentWidth =
          sequenceRect.width;

        const currentHeight =
          sequenceRect.height;

        if (isVertical) {
          if (currentHeight > 0) {
            setSequenceHeight(
              Math.ceil(
                currentHeight
              )
            );

            const containerHeight =
              container.clientHeight;

            if (
              containerHeight > 0
            ) {
              const copiesNeeded =
                Math.ceil(
                  containerHeight /
                    currentHeight
                ) +
                ANIMATION_CONFIG.COPY_HEADROOM;

              setCopyCount(
                Math.max(
                  ANIMATION_CONFIG.MIN_COPIES,
                  copiesNeeded
                )
              );
            }
          }
        } else {
          if (currentWidth > 0) {
            setSequenceWidth(
              Math.ceil(
                currentWidth
              )
            );

            const copiesNeeded =
              Math.ceil(
                containerWidth /
                  currentWidth
              ) +
              ANIMATION_CONFIG.COPY_HEADROOM;

            setCopyCount(
              Math.max(
                ANIMATION_CONFIG.MIN_COPIES,
                copiesNeeded
              )
            );
          }
        }
      }, [isVertical]);

    useResizeObserver(
      updateDimensions,
      [
        containerRef,
        sequenceRef,
      ],
      [
        items,
        gap,
        fontSize,
        isVertical,
      ]
    );

    /* ===================================================== */
    /* Animation */
    /* ===================================================== */

    useAnimationLoop(
      trackRef,
      targetVelocity,
      sequenceWidth,
      sequenceHeight,
      isHovered,
      effectiveHoverSpeed,
      isVertical
    );

    /* ===================================================== */
    /* CSS Variables */
    /* ===================================================== */

    const cssVariables =
      useMemo(
        () =>
          ({
            "--textloop-gap": `${gap}px`,
            "--textloop-font-size": `${fontSize}px`,
            ...(fadeOutColor && {
              "--textloop-fade-color":
                fadeOutColor,
            }),
          }) as React.CSSProperties,
        [
          gap,
          fontSize,
          fadeOutColor,
        ]
      );

    /* ===================================================== */
    /* Item Renderer */
    /* ===================================================== */

    const renderItem =
      useCallback(
        (
          item: TextLoopItem,
          key: React.Key
        ) => {
          const text = (
            <span
              className={cx(
                `
                inline-flex
                shrink-0
                items-center
                whitespace-nowrap
                text-[length:var(--textloop-font-size)]
                font-semibold
                leading-none
                text-[var(--color-text-secondary)]
                transition-all
                duration-300
                `,
                scaleOnHover &&
                  `
                  group-hover:text-[var(--color-primary)]
                  group-hover:scale-105
                  `
              )}
            >
              {item.text}
            </span>
          );

          const content = item.href ? (
            <a
              href={item.href}
              aria-label={
                item.ariaLabel ??
                item.text
              }
              className="
                inline-flex
                shrink-0
                items-center
                no-underline
                transition-opacity
                duration-200
                hover:opacity-80
              "
            >
              {text}
            </a>
          ) : (
            text
          );

          return (
            <li
              key={key}
              className={cx(
                `
                flex
                shrink-0
                items-center
                `,
                isVertical
                  ? "mb-[var(--textloop-gap)]"
                  : "mr-[var(--textloop-gap)]"
              )}
            >
              {content}
            </li>
          );
        },
        [
          isVertical,
          scaleOnHover,
        ]
      );

    /* ===================================================== */
    /* Repeated Sequences */
    /* ===================================================== */

    const textLists =
      useMemo(() => {
        return Array.from(
          {
            length: copyCount,
          },
          (_, copyIndex) => (
            <ul
              key={`copy-${copyIndex}`}
              ref={
                copyIndex === 0
                  ? sequenceRef
                  : undefined
              }
              role="list"
              aria-hidden={
                copyIndex > 0
              }
              className={cx(
                `
                flex
                shrink-0
                items-center
                `,
                isVertical
                  ? "flex-col"
                  : "flex-row"
              )}
            >
              {items.map(
                (item, itemIndex) =>
                  renderItem(
                    item,
                    `${copyIndex}-${itemIndex}`
                  )
              )}
            </ul>
          )
        );
      }, [
        copyCount,
        items,
        isVertical,
        renderItem,
      ]);

    /* ===================================================== */
    /* Mouse Events */
    /* ===================================================== */

    const handleMouseEnter =
      useCallback(() => {
        if (
          effectiveHoverSpeed !==
          undefined
        ) {
          setIsHovered(true);
        }
      }, [effectiveHoverSpeed]);

    const handleMouseLeave =
      useCallback(() => {
        if (
          effectiveHoverSpeed !==
          undefined
        ) {
          setIsHovered(false);
        }
      }, [effectiveHoverSpeed]);

    /* ===================================================== */
    /* Container Style */
    /* ===================================================== */

    const containerStyle =
      useMemo(() => {
        return {
          width:
            toCssLength(width) ??
            "100%",

          ...cssVariables,

          ...style,
        } as React.CSSProperties;
      }, [
        width,
        cssVariables,
        style,
      ]);

    /* ===================================================== */
    /* JSX */
    /* ===================================================== */

    return (
      <div
        ref={containerRef}
        className={cx(
          `
          group
          relative
          w-full
          overflow-hidden
          `,
          isVertical &&
            "h-full",
          className
        )}
        style={containerStyle}
        role="region"
        aria-label={ariaLabel}
      >
        {/* =============================================== */}
        {/* Fade Edges */}
        {/* =============================================== */}

        {fadeOut && (
          <>
            {isVertical ? (
              <>
                <div
                  aria-hidden
                  className="
                    pointer-events-none
                    absolute
                    inset-x-0
                    top-0
                    z-10
                    h-16
                    bg-[linear-gradient(to_bottom,var(--textloop-fade-color,var(--color-background)),transparent)]
                  "
                />

                <div
                  aria-hidden
                  className="
                    pointer-events-none
                    absolute
                    inset-x-0
                    bottom-0
                    z-10
                    h-16
                    bg-[linear-gradient(to_top,var(--textloop-fade-color,var(--color-background)),transparent)]
                  "
                />
              </>
            ) : (
              <>
                <div
                  aria-hidden
                  className="
                    pointer-events-none
                    absolute
                    inset-y-0
                    left-0
                    z-10
                    w-16
                    bg-[linear-gradient(to_right,var(--textloop-fade-color,var(--color-background)),transparent)]
                  "
                />

                <div
                  aria-hidden
                  className="
                    pointer-events-none
                    absolute
                    inset-y-0
                    right-0
                    z-10
                    w-16
                    bg-[linear-gradient(to_left,var(--textloop-fade-color,var(--color-background)),transparent)]
                  "
                />
              </>
            )}
          </>
        )}

        {/* =============================================== */}
        {/* Moving Track */}
        {/* =============================================== */}

        <div
          ref={trackRef}
          onMouseEnter={
            handleMouseEnter
          }
          onMouseLeave={
            handleMouseLeave
          }
          className={cx(
            `
            relative
            z-0
            flex
            w-max
            shrink-0
            will-change-transform
            select-none
            `,
            isVertical
              ? "h-max flex-col"
              : "flex-row"
          )}
        >
          {textLists}
        </div>
      </div>
    );
  }
);

TextLoop.displayName =
  "TextLoop";

export default TextLoop;