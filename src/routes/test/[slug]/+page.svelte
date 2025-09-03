<script lang="ts">
	import {
		Table,
		TableBody,
		TableBodyCell,
		TableBodyRow,
		TableHead,
		TableHeadCell,
		Input
	} from 'flowbite-svelte';
	import { EnvelopeSolid } from 'flowbite-svelte-icons';
	import type { Stock, Category } from './robot';
	import { robotData } from './robot';

	const { data } = $props();
	//let stocksInfo = data.eachStockInfo;
	let searchTerm = $state('');
	let searchText = '';
	let stocksInfo = $derived.by(() => {
		return (data.eachStockInfo ?? []).filter((item) => {
			if (!searchTerm) return true;
			const lowerTerm = searchTerm.toLowerCase();

			return (
				item?.c?.toLowerCase().includes(lowerTerm) || item?.n?.toLowerCase().includes(lowerTerm)
			);
		});
	});
	let totalCount = $derived(stocksInfo.length);
	console.log(stocksInfo);

	let timeout: number;
	function onInput() {
		clearTimeout(timeout);
		timeout = setTimeout(() => {
			searchTerm = searchText;
		}, 1000); // 等待1000ms沒有輸入才搜尋
	}

	// 按鈕點擊時展開所有機器人股票
	let showRobotTerm = $state(false);
	let robotStocksInfo = $derived.by(() => {
		// 先把 robotData 展平成一個 { code, category, title } 的陣列
		const stockMeta = robotData.flatMap((category) =>
			category.sub.flatMap((sub) =>
				sub.element.map((s) => ({
					code: s.code.toString(),
					category: category.category,
					title: sub.title
				}))
			)
		);

		// 篩選 eachStockInfo，並加上 category/title/count
		return (data.eachStockInfo ?? [])
			.map((stock) => {
				// 找出這支股票在 robotData 的所有匹配
				const matches = stockMeta.filter((m) => m.code === stock.c);

				if (matches.length === 0) return null; // 不在 robotData 裡的就丟掉

				return {
					...stock,
					category: [...new Set(matches.map((m) => m.category))].join(', '), // 去重後合併
					title: [...new Set(matches.map((m) => m.title))].join(', '), // 去重後合併
					count: matches.length
				};
			})
			.filter(Boolean); // 把 null 過濾掉
	});
</script>

<svelte:head>
	<title>Test</title>
	<meta name="description" content="Test this app" />
</svelte:head>

<article>
	<div class="flex items-center gap-2">
		<div style="margin-bottom: 1rem;">
			<button
				onclick={() => {
					showRobotTerm = !showRobotTerm;
				}}
				class="transform rounded px-4 py-2 text-white transition duration-200 active:scale-95"
				class:bg-blue-500={!showRobotTerm}
				class:bg-red-500={showRobotTerm}
			>
				{showRobotTerm ? '關閉機器人股票' : '顯示機器人股票'}
			</button>
		</div>

		<div style="width: auto; margin-bottom: 1rem;">
			<Input
				type="text"
				bind:value={searchText}
				placeholder="輸入停止1秒後搜尋"
				class="ps-9"
				oninput={onInput}
			>
				{#snippet left()}
					<EnvelopeSolid class="h-5 w-5" />
				{/snippet}
			</Input>
		</div>
		<span class="text-sm text-gray-600" style="margin-top: 0.5rem;"
			>共 {!showRobotTerm ? totalCount : robotStocksInfo.length} 筆資料</span
		>
	</div>
	<Table shadow>
		{#if !showRobotTerm}
			<TableHead style="font-size: 0.9rem;">
				<TableHeadCell>股票代號</TableHeadCell>
				<TableHeadCell>名稱</TableHeadCell>
				<TableHeadCell>成交價</TableHeadCell>
				<TableHeadCell>成交量</TableHeadCell>
				<TableHeadCell>累積成交量</TableHeadCell>
				<TableHeadCell>最高價</TableHeadCell>
				<TableHeadCell>最低價</TableHeadCell>
				<TableHeadCell>昨收價</TableHeadCell>
				<TableHeadCell>漲跌百分比</TableHeadCell>
				<TableHeadCell>詳細資訊</TableHeadCell>
			</TableHead>

			<TableBody>
				{#each stocksInfo as stock}
					<TableBodyRow>
						<TableBodyCell>{stock.c}</TableBodyCell>
						<!-- 股票代號 -->
						<TableBodyCell>{stock.n}</TableBodyCell>
						<!-- 名稱 -->
						<TableBodyCell>
							<span class={stock.state[0]}>{stock.z}</span>
						</TableBodyCell>
						<!-- 成交價 -->
						<TableBodyCell>{stock.tv}</TableBodyCell>
						<!-- 成交量 -->
						<TableBodyCell>{stock.v}</TableBodyCell>
						<!-- 累積成交量 -->
						<TableBodyCell>
							<span class={stock.state[1]}>{stock.h}</span>
						</TableBodyCell>
						<!-- 最高價 -->
						<TableBodyCell>
							<span class={stock.state[2]}>{stock.l}</span>
						</TableBodyCell>
						<!-- 最低價 -->
						<TableBodyCell>{stock.y}</TableBodyCell>
						<!-- 昨收價 -->
						<TableBodyCell>
							<span class={stock.state[3]}>{stock.ch}</span>
						</TableBodyCell>
						<!-- 漲跌百分比 -->
						<TableBodyCell>{'More'}</TableBodyCell>
						<!-- More -->
					</TableBodyRow>
				{/each}
			</TableBody>
		{/if}

		{#if showRobotTerm}
			<TableHead style="font-size: 0.9rem;">
				<TableHeadCell>股票代號</TableHeadCell>
				<TableHeadCell>名稱</TableHeadCell>
				<TableHeadCell>成交價</TableHeadCell>
				<TableHeadCell>最高價</TableHeadCell>
				<TableHeadCell>最低價</TableHeadCell>
				<TableHeadCell>昨收價</TableHeadCell>
				<TableHeadCell>漲跌百分比</TableHeadCell>
				<TableHeadCell>分類</TableHeadCell>
				<!--<TableHeadCell>細項</TableHeadCell>-->
				<TableHeadCell>出現次數</TableHeadCell>
			</TableHead>

			<TableBody>
				{#each robotStocksInfo as stock}
					<TableBodyRow>
						<TableBodyCell>{stock.c}</TableBodyCell>
						<!-- 股票代號 -->
						<TableBodyCell>{stock.n}</TableBodyCell>
						<!-- 名稱 -->
						<TableBodyCell>
							<span class={stock.state[0]}>{stock.z}</span>
						</TableBodyCell>
						<!-- 成交價 -->
						<TableBodyCell>
							<span class={stock.state[1]}>{stock.h}</span>
						</TableBodyCell>
						<!-- 最高價 -->
						<TableBodyCell>
							<span class={stock.state[2]}>{stock.l}</span>
						</TableBodyCell>
						<!-- 最低價 -->
						<TableBodyCell>{stock.y}</TableBodyCell>
						<!-- 昨收價 -->
						<TableBodyCell>
							<span class={stock.state[3]}>{stock.ch}</span>
						</TableBodyCell>
						<!-- 漲跌百分比 -->
						<TableBodyCell>{stock.category}</TableBodyCell>
						<!-- 分類 -->
						<!--<TableBodyCell>{stock.title}</TableBodyCell>-->
						<!-- 細項 -->
						<TableBodyCell>{stock.count}</TableBodyCell>
						<!-- 出現次數 -->
					</TableBodyRow>
				{/each}
			</TableBody>
		{/if}
	</Table>
</article>

<style>
	:global(.rise) {
		color: red;
	}
	:global(.fall) {
		color: green;
	}
	:global(.neutral) {
	}

	:global(.limit-up) {
		background-color: red;
		color: white;
		font-weight: bold;
	}

	:global(.limit-down) {
		background-color: green;
		color: white;
		font-weight: bold;
	}
</style>
