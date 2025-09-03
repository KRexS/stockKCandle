<script lang="ts">
  import { fly, fade } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';

  export let message: string;
  export let duration = 3000; // 預設顯示時間 3 秒

  let visible = true;

  // 自動消失
  setTimeout(() => visible = false, duration);
</script>

{#if visible}
  <div class="toast" transition:fly="{{ x: 100, duration: 500, easing: cubicOut }}">
    {message}
  </div>
{/if}

<style>
  .toast {
    background: #7dd4fc;
    color: #fff;
    padding: 1rem;
    border-radius: 8px;
    box-shadow: 0 0 10px rgba(0,0,0,0.3);
    min-width: 200px;
    max-width: 300px;
    margin-top: 0.5rem;
  }
</style>
