<template>
  <v-app>
    <v-app-bar color="primary" prominent>
      <v-app-bar-nav-icon @click="drawer = !drawer"></v-app-bar-nav-icon>
      <v-app-bar-title>My Business</v-app-bar-title>
      
      <v-spacer></v-spacer>
      
      <v-avatar color="white" size="40" class="mr-4">
        <span class="text-primary font-weight-bold">B</span>
      </v-avatar>
    </v-app-bar>

    <MenuDrawer
      v-model="drawer"
      v-model:rail="rail"
      @logout="handleLogout"
    />

    <v-main>
      <v-container fluid>
        <router-view />
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import MenuDrawer from '@/components/common/MenuDrawer.vue'

const router = useRouter()
const drawer = ref(true)  
const rail = ref(false)   

function handleLogout() {
  console.log('Déconnexion...')
  router.push('/')
}
</script>