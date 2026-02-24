<template>
  <v-card>
    <v-card-item>
      <v-card-title>{{ client.nom }} {{ client.prenom }}</v-card-title>
      <v-card-subtitle>Âge: {{ client.age }} ans</v-card-subtitle>
    </v-card-item>
    
    <v-card-actions>
      <v-btn
        color="warning"
        variant="text"
        @click="$emit('edit', client.id)"
      >
        <v-icon>mdi-pencil</v-icon>
        Modifier
      </v-btn>
      
      <v-btn
        color="error"
        variant="text"
        @click="$emit('delete', client)"
      >
      
        <v-icon>mdi-delete</v-icon>
        Supprimer
      </v-btn>
    </v-card-actions>
  </v-card>
</template>

<script setup>
defineProps({
  client: {
    type: Object,
    required: true
  }
})

defineEmits(['edit', 'delete'])
</script>