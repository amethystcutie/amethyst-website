<script>
</script>

<!-- Fairy lights!! -->
<!-- Inspired by https://codepen.io/tobyj/pen/QjvEex -->

<div class="lights-wrapper" aria-hidden="true">
    <ul class="lights">
        {#each {length: 30}, i}
            <li></li>
        {/each}
    </ul>
</div>

<style lang="scss">
  $colour-primary: #ffefa6;
  $colour-secondary: #ffc7fe;
  $wire-colour: #222;
  $bulb-width: 30px;
  $bulb-height: 30px;
  $gap-x: 80px;
  $offset-y: 15px;

  .lights {
    overflow: hidden;
    pointer-events: none;
    padding: 1rem 0 5rem 0;
    margin-bottom: -5rem;
    display: flex;
    justify-content: center;
    gap: 30px $gap-x;

    li {
      flex: none;
      position: relative;
      animation-fill-mode: both;
      animation-iteration-count: infinite;
      list-style: none;
      padding: 0;
      width: $bulb-width;
      height: $bulb-height;
      border-radius: 50%;
      background-color: $colour-primary;
      box-shadow: 0 $bulb-height/6 $bulb-width*2 3px rgba($colour-primary, 1);
      animation-name: lighting-primary;
      animation-duration: 2s;

      &::before {
        content: '';
        position: absolute;
        top: 0 - $bulb-height/6;
        left: 50%;
        transform: translateX(-50%);
        width: $bulb-width/2;
        height: $bulb-height/3;
        background-color: $wire-colour;
        border-radius: 3px;
        z-index: 2;
      }

      &::after {
        content: '';
        position: absolute;
        z-index: -1;
        top: 0 - $bulb-height/2;
        left: $bulb-width - 3;
        width: $gap-x + 12;
        height: $bulb-height/3 * 2;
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
        background-color: $colour-secondary;
        box-shadow: 0 5px 24px 3px rgba($colour-secondary, 1);
        animation-name: lighting-secondary;
        animation-delay: 0.5s;

        &::after {
          transform: rotate(-10deg);
          transform-origin: left bottom;
        }
      }
    }
  }

  @keyframes lighting-primary {
    50% {
      box-shadow: 0 5px 24px 3px rgba($colour-primary, 0.25);
    }
  }

  @keyframes lighting-secondary {
    50% {
      box-shadow: 0 5px 24px 3px rgba($colour-secondary, 0.25);
    }
  }
</style>