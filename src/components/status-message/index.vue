<script setup lang=ts>
import { useContentOrder } from '@/hooks/use-content';
const orderNo = useContentOrder();
</script>

<template>
    <p class="status-msg">
        <template v-if="orderNo">
            订单#{{ orderNo }}&nbsp;已支付，您购买的内容如下：
        </template>

        <template v-else>
            您购买的内容如下：
        </template>
    </p>

    <!-- 以下是废案 -->
    <!-- <template v-if="false && orderNo">
        <p class="status-msg">
            订单#{{ orderNo }}&nbsp;已支付，目前库存不足，您还有8964件未发货，请联系商家客服发货，商家客服QQ：<a href="http://wpa.qq.com/msgrd?v=3&uin=10001&site=qq&menu=yes" target="_blank">10001</a><br />已发货商品见下方：
        </p>
    </template> -->

    <!-- <template v-if="false && orderNo">
        <p class="status-msg">
            订单#{{ orderNo }}&nbsp;已支付，目前库存不足，您购买的8964件未发货，请联系商家客服发货<br />商家客服QQ：<a href="http://wpa.qq.com/msgrd?v=3&uin=10001&site=qq&menu=yes" target="_blank">10001</a>
        </p>
    </template> -->
</template>

<style lang=scss scoped />
