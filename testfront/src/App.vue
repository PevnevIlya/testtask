<template>
  <div>
    <h1>Список компаний ({{ companies.length }})</h1>

    <button @click="load" :disabled="loading">
      {{ loading ? "Загрузка..." : "Загрузить компании" }}
    </button>

    <div v-if="loading">Загружаю...</div>

    <ul v-if="!loading">
      <li v-for="c in companies" :key="c.ID">
        <strong>{{ c.TITLE }}</strong> (ID: {{ c.ID }})
      </li>
    </ul>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      companies: [],
      loading: false
    };
  },
  methods: {
    async load() {
      this.loading = true;
      const res = await axios.get("http://localhost:3000/api/companies");
      this.companies = res.data.companies;
      this.loading = false;
    }
  }
};
</script>
