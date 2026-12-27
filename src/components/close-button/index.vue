<script setup lang=ts>
const onClose = (): void => {
    window?.close();
};
</script>

<template>
    <a class="close-button" @click=onClose>
        关闭
    </a>
</template>

<style lang=scss scoped>
.close-button {
    float: right;
}
</style>
