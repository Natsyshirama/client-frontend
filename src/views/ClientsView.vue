<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <div class="d-flex justify-space-between align-center mb-4">
          <h2 class="text-h4">Liste des Clients</h2>
          <v-btn color="primary" @click="goToAddForm">
            <v-icon start>mdi-plus</v-icon>
            Ajouter Client
          </v-btn>
        </div>

        <!-- Utilisation du composant SearchBar -->
        <SearchBar
          v-model="searchQuery"
          label="Rechercher un client"
          placeholder="Nom, prénom..."
          class="mb-4"
        />
      </v-col>
    </v-row>

    <!-- Affichage avec ClientCard -->
    <v-row>
      <v-col
        v-for="client in filteredClients"
        :key="client.id"
        cols="12"
        md="6"
        lg="4"
      >
        <ClientCard
          :client="client"
          @edit="editClient"
          @delete="confirmDelete"
        />
      </v-col>
    </v-row>

    <!-- Vuetify dialog utilisé pour la confirmation -->
    <v-dialog v-model="deleteDialog" max-width="500">
      <v-card>
        <v-card-title class="text-h6">Supprimer le client</v-card-title>
        <v-card-text>
          Voulez-vous supprimer
          {{ clientToDelete ? clientToDelete.nom : '' }}
          {{ clientToDelete ? clientToDelete.prenom : '' }} ?
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn text @click="deleteDialog = false">Annuler</v-btn>
          <v-btn color="error" dark @click="deleteClient">Supprimer</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-snackbar v-model="snackbar.show" :color="snackbar.color">
      {{ snackbar.message }}
    </v-snackbar>
  </v-container>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from '@/services/api'

// Composants réutilisables
import SearchBar from '@/components/common/SearchBar.vue'
import ClientCard from '@/components/clients/ClientCard.vue'
import ConfirmDialog from '@/components/common/ConfirmDialog.vue'

const router = useRouter()
const clients = ref([])
const searchQuery = ref('')
const deleteDialog = ref(false)
const clientToDelete = ref(null)
const snackbar = ref({ show: false, message: '', color: 'success' })

// Propriété calculée pour filtrer les clients
const filteredClients = computed(() => {
  if (!searchQuery.value) return clients.value
  
  const query = searchQuery.value.toLowerCase()
  return clients.value.filter(client => 
    client.nom.toLowerCase().includes(query) ||
    client.prenom.toLowerCase().includes(query)
  )
})

onMounted(loadClients)

async function loadClients() {
  try {
    const response = await api.getClients()
    clients.value = response.data
  } catch (error) {
    showNotification('Erreur de chargement', 'error')
  }
}

function goToAddForm() {
  router.push('/clients/ajouter')
}

function editClient(id) {
  router.push(`/clients/modifier/${id}`)
}

function confirmDelete(client) {
  clientToDelete.value = client
  deleteDialog.value = true
}

async function deleteClient() {
  try {
    await api.deleteClient(clientToDelete.value.id)
    await loadClients()
    deleteDialog.value = false
    showNotification('Client supprimé', 'success')
  } catch (error) {
    showNotification('Erreur de suppression', 'error')
  }
}

function showNotification(message, color) {
  snackbar.value = { show: true, message, color }
}
</script>