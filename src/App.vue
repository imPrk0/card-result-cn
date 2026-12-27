<script setup lang=ts />

<template>
    <h3>
        {{ true ? '订单已支付' : '支付失败！' }}
    </h3>

    <div>
        <!-- 上面的小骚话 -->
        <StatusMessage />

        <!-- 卡密 -->
        <Cards />

        <br />

        <!-- 关闭按钮 -->
        <CloseButton />

        <br />
    </div>
</template>

<style lang=scss scoped />
