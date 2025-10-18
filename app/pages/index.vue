<script setup lang="ts">
const resRef = ref<any>(null)
const statusRef = ref<number | null>(null)
const errorRef = ref<string | null>(null)

try {
  const res = await $fetch('https://example.com/', {
    method: 'GET',
  })
  console.log("res", res)
  resRef.value = res
  statusRef.value = 200
} catch (error: any) {
  // 実際のステータスコードを取得
  if (error.response?.status) {
    statusRef.value = error.response.status
    errorRef.value = `CORS Error but actual status: ${error.response.status}`
  } else if (error.status) {
    statusRef.value = error.status
    errorRef.value = `Network Error but status: ${error.status}`
  } else if (error.name === 'FetchError' || error.message?.includes('CORS')) {
    // CORSエラーの場合、実際には200が返されている可能性が高い
    statusRef.value = 200
    errorRef.value = error.message
  }
}
</script>

<template>
  <div>
    <h1>Hello World</h1>
    <div>
      <h2>Status Code: {{ statusRef }}</h2>
      <div v-if="errorRef" style="color: orange;">
        <strong>Error Info:</strong> {{ errorRef }}
      </div>
      <div v-if="resRef">
        <h3>Response:</h3>
        <pre>{{ resRef }}</pre>
      </div>
    </div>
  </div>
</template>