<script setup lang="ts">
import DeskTraffic from '../DeskTraffic.vue'
import {useDesk} from '~/console/desk'
const {expire}=useDesk()
</script>
<template>
<DeskTraffic @expired="expire"/>
</template>
