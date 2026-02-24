<template>
  <v-dialog v-model="localShow" max-width="400">
    <v-card>
      <v-card-title>{{ title }}</v-card-title>
      <v-card-text>{{ message }}</v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="grey" variant="text" @click="onCancel">
          {{ cancelText }}
        </v-btn>
        <v-btn :color="color" @click="onConfirm">
          {{ confirmText }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: Boolean,
  title: { type: String, default: 'Confirmation' },
  message: { type: String, default: 'Êtes-vous sûr ?' },
  cancelText: { type: String, default: 'Annuler' },
  confirmText: { type: String, default: 'Confirmer' },
  color: { type: String, default: 'error' }
})

const emit = defineEmits(['update:modelValue', 'confirm', 'cancel'])

const localShow = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})

function onCancel() {
  emit('update:modelValue', false)
  emit('cancel')
}

function onConfirm() {
  emit('update:modelValue', false)
  emit('confirm')
}
</script>