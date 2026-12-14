<script>
    import acceptableAnimal from "#lib/assets/images/silly/acceptable animal.png";
    import guntunae from "#lib/assets/images/silly/guntunae.jpeg";
</script>

<h1 class="font-header text-3xl">stupid images</h1>

<div class="flex gap-4" id="gallery-list">
    <div>
        <img src={acceptableAnimal} alt="">
        <span>acceptable animal</span>
    </div>
    <div>
        <img src={guntunae} alt="">
        <span>guntunae</span>
    </div>

</div>

<style lang="scss">
    #gallery-list {
      img {
        max-height: 16rem;
        border-radius: 1rem;
      }
    }
</style>