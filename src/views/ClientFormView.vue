<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" md="8">
        <v-card>
          <v-card-title>
            <span class="text-h5">{{ isEdit ? 'Modifier' : 'Ajouter' }} Client</span>
          </v-card-title>

          <v-card-text>
            <!-- Utilisation de composants de formulaire Vuetify directement -->
            <v-form ref="form" v-model="valid">
              <v-text-field
                v-model="client.nom"
                label="Nom"
                :rules="[v => !!v || 'Nom requis']"
                required
              />

              <v-text-field
                v-model="client.prenom"
                label="Prénom"
              />

              <v-text-field
                v-model="client.age"
                label="Âge"
                type="number"
                :rules="[v => !v || v > 0 || 'Âge invalide']"
              />
            </v-form>
          </v-card-text>

          <v-card-actions>
            <v-spacer />
            <v-btn color="grey" variant="text" @click="router.push('/clients')">
              Annuler
            </v-btn>
            <v-btn
              color="primary"
              @click="saveClient"
              :loading="loading"
            >
              Enregistrer
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '@/services/api'

const route = useRoute()
const router = useRouter()
const form = ref(null)
const valid = ref(true)
const loading = ref(false)

const client = reactive({
  nom: '',
  prenom: '',
  age: null
})

const isEdit = computed(() => route.params.id)

onMounted(async () => {
  if (isEdit.value) {
    try {
      const response = await api.getClient(route.params.id)
      Object.assign(client, response.data)  // Remplit le formulaire
    } catch (error) {
      // Gérer l'erreur
    }
  }
})

async function saveClient() {
  const { valid } = await form.value.validate()
  if (!valid) return

  loading.value = true
  try {
    if (isEdit.value) {
      await api.updateClient(route.params.id, client)
    } else {
      await api.createClient(client)
    }
    router.push('/clients')
  } catch (error) {
    loading.value = false
  }
}
</script>