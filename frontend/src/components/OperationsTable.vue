<script setup lang="ts">
import type { OperationRecord } from "../types";
import { TABLE_MESSAGES } from "../constants/messages";

defineProps<{
  records: OperationRecord[];
  filterTitle: string | null;
}>();
</script>

<template>
  <div v-if="records.length === 0" class="empty-state">
    <p class="empty-text">
      {{ filterTitle ? TABLE_MESSAGES.noRecordsForModule(filterTitle) : TABLE_MESSAGES.noRecords }}
    </p>
    <p class="empty-hint">{{ TABLE_MESSAGES.emptyHint }}</p>
  </div>
  <el-table v-else :data="records" style="width: 100%" size="large">
    <el-table-column prop="name" label="模块" />
    <el-table-column prop="owner" label="负责人" />
    <el-table-column prop="status" label="状态" />
    <el-table-column prop="metric" label="指标" />
  </el-table>
</template>
