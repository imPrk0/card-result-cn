<script setup lang=ts>
import { useContent } from '@/hooks/use-content';
const cards = useContent();

const { copy, copied, isSupported } = useClipboard({
    source: cards,
    copiedDuring: 1000
});

const onCopy = (): void => {
    if (!isSupported.value) return alert('浏览器不支持复制功能，请手动复制！');
    copy();
};
</script>

<template>
    <div>
        <textarea class="card-txt" title=卡密列表 rows=6 readonly>{{ cards }}</textarea>

        <a @click=onCopy>
            {{ !copied ? '一键复制' : '复制成功！' }}
        </a>
    </div>
</template>

<style lang=scss scoped>
.card-txt {
    width: 100%;
    border: 1px solid #999999;
}
</style>
