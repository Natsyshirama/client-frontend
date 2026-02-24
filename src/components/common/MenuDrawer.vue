<template>
  <v-navigation-drawer
    v-model="drawer"
    :rail="rail"
    @click="rail = false"
    permanent
  >
    <v-list-item
      prepend-avatar="https://randomuser.me/api/portraits/men/1.jpg"
      title="Mon Application"
      subtitle="v1.0.0"
      class="mb-4"
    >
      <template v-slot:append>
        <v-btn
          variant="text"
          icon="mdi-chevron-left"
          @click.stop="toggleRail"
        ></v-btn>
      </template>
    </v-list-item>

    <v-divider></v-divider>

    <v-list density="compact" nav>
      <v-list-item
        v-for="item in menuItems"
        :key="item.value"
        :prepend-icon="item.icon"
        :title="item.title"
        :value="item.value"
        :to="{ name: item.routeName }"
        :exact="item.exact"
      ></v-list-item>
    </v-list>

    <template v-slot:append>
      <v-divider></v-divider>
      <v-list density="compact" nav>
        <v-list-item
          prepend-icon="mdi-logout"
          title="Déconnexion"
          value="logout"
          @click="handleLogout"
        ></v-list-item>
      </v-list>
    </template>
  </v-navigation-drawer>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: true
  },
  rail: {
    type: Boolean,
    default: false
  },
  menuItems: {
    type: Array,
    default: () => [
      {
        icon: 'mdi-home',
        title: 'Accueil',
        value: 'home',
        routeName: 'home',
        exact: true
      },
      {
        icon: 'mdi-account-group',
        title: 'Clients',
        value: 'clients',
        routeName: 'clients',
        exact: false
      }
    ]
  }
})

const emit = defineEmits(['update:modelValue', 'update:rail', 'logout'])

const drawer = ref(props.modelValue)
const railMode = ref(props.rail)

watch(() => props.modelValue, (newVal) => {
  drawer.value = newVal
})

watch(() => props.rail, (newVal) => {
  railMode.value = newVal
})

watch(drawer, (newVal) => {
  emit('update:modelValue', newVal)
})

watch(railMode, (newVal) => {
  emit('update:rail', newVal)
})

function toggleRail() {
  railMode.value = !railMode.value
}

function handleLogout() {
  emit('logout')
}
</script>

<style scoped>
.v-navigation-drawer--rail .v-list-item__content {
  display: none;
}
</style>