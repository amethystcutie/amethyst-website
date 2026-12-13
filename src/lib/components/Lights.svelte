<script>
</script>

<!-- Fairy lights!! -->
<!-- Inspired by https://codepen.io/tobyj/pen/QjvEex -->

<div class="lights-wrapper" aria-hidden="true">
    <svg width="0" height="0" class="absolute">
        <defs>
            <clipPath id="clip-star" clipPathUnits="objectBoundingBox">
                <path xmlns="http://www.w3.org/2000/svg"
                      d="M0.539,0.025 C0.532,0.01 0.517,0 0.5,0 C0.484,0 0.469,0.01 0.461,0.025 L0.327,0.299 L0.037,0.348 C0.021,0.35 0.007,0.362 0.002,0.379 C-0.003,0.395 0.001,0.413 0.013,0.425 L0.221,0.643 L0.175,0.947 C0.172,0.964 0.179,0.981 0.192,0.991 C0.206,1.001 0.223,1.003 0.238,0.995 L0.5,0.855 L0.762,0.995 C0.777,1.003 0.795,1.001 0.808,0.991 C0.821,0.981 0.828,0.964 0.825,0.947 L0.779,0.643 L0.987,0.425 C0.999,0.413 1.003,0.395 0.998,0.379 C0.993,0.362 0.979,0.35 0.963,0.348 L0.673,0.299 L0.539,0.025 Z"/>
            </clipPath>
            <clipPath id="clip-heart" clipPathUnits="objectBoundingBox">
                <path xmlns="http://www.w3.org/2000/svg"
                      d="M0.471,0.123 L0.5,0.169 L0.529,0.123 C0.578,0.046 0.657,0 0.74,0 C0.884,0 1,0.133 1,0.297 L1,0.303 C1,0.553 0.727,0.844 0.584,0.969 C0.56,0.99 0.53,1 0.5,1 C0.47,1 0.44,0.99 0.416,0.969 C0.273,0.844 0,0.553 0,0.303 L0,0.297 C0,0.133 0.116,0 0.26,0 C0.343,0 0.422,0.046 0.471,0.123 Z"/>
            </clipPath>
        </defs>
    </svg>

    <ul class="lights">
        {#each {length: 63}, i}
            <li>
                <div class="glow">
                    <div class="bulb"></div>
                </div>
            </li>
        {/each}
    </ul>
</div>

<style lang="scss">
  @use "sass:color";

  $colour-primary: #ffb941;
  $colour-secondary: #ff8bb9;
  $wire-colour: #222;
  $bulb-width: 30px;
  $bulb-height: 30px;
  $gap-x: 80px;
  $offset-y: 15px;

  .lights {
    position: fixed;
    top: 0;
    overflow: hidden;
    pointer-events: none;
    padding: 1rem 0 5rem 0;
    margin-bottom: -4rem;
    display: flex;
    justify-content: center;
    gap: 30px $gap-x;

    li {
      flex: none;
      position: relative;
      list-style: none;
      padding: 0;
      width: $bulb-width;
      height: $bulb-height;

      &:nth-child(even) .glow {
        animation-name: lighting-primary;
        filter: drop-shadow(0 4px 10px rgba($colour-primary, 1));
      }

      .glow {
        width: 100%;
        height: 100%;
        animation-duration: 2s;
        animation-fill-mode: both;
        animation-iteration-count: infinite;

        .bulb {
          width: 100%;
          height: 100%;
          background: $colour-primary;
          background: radial-gradient(
                  circle,
                  color.scale($colour-primary,
                  $lightness: 50%) 30%,
                  $colour-primary
          );
          clip-path: url(#clip-star);
        }
      }

      &::before {
        content: '';
        position: absolute;
        top: calc(0px - $bulb-height / 6);
        left: 50%;
        transform: translateX(-50%);
        width: calc($bulb-width / 2);
        height: calc($bulb-height / 3);
        background-color: $wire-colour;
        border-radius: 3px;
        z-index: -2;
      }

      &::after {
        content: '';
        position: absolute;
        z-index: -1;
        top: calc(0px - $bulb-height / 2);
        left: calc($bulb-width - 3px);
        width: calc($gap-x + 12px);
        height: calc($bulb-height / 3 * 2);
        border-bottom: 2px solid $wire-colour;
        border-radius: 50%;
        transform: rotate(10deg);
        transform-origin: left bottom;
      }

      &:last-child::after {
        display: none;
      }

      &:nth-child(odd) {
        top: $offset-y;


        .glow {
            animation-name: lighting-secondary;
            filter: drop-shadow(0 4px 10px rgba($colour-secondary, 1));

          animation-delay: 1s;

          .bulb {
            background: $colour-secondary;
            background: radial-gradient(
                    circle,
                    color.scale($colour-secondary,
                    $lightness: 50%) 30%,
                    $colour-secondary
            );
            clip-path: url(#clip-heart);
            transform: scale(1, 0.9);
          }
        }

        &::after {
          transform: rotate(-10deg);
          transform-origin: left bottom;
        }
      }
    }
  }

  @keyframes lighting-primary {
    50% {
      filter: drop-shadow(0 0 3px rgba($colour-primary, 0.25));
    }
  }

  @keyframes lighting-secondary {
    50% {
      filter: drop-shadow(0 0 3px rgba($colour-secondary, 0.25));
    }
  }
</style>