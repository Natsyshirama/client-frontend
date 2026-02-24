<template>
  <v-text-field
    :model-value="modelValue"
    @update:model-value="$emit('update:modelValue', $event)"
    :label="label"
    :placeholder="placeholder"
    prepend-inner-icon="mdi-magnify"
    clearable
    variant="outlined"
    density="compact"
    hide-details
  ></v-text-field>
</template>

<script setup>
defineProps({
  modelValue: String,
  label: { type: String, default: 'Rechercher' },
  placeholder: { type: String, default: 'Rechercher...' }
})

defineEmits(['update:modelValue'])
</script>