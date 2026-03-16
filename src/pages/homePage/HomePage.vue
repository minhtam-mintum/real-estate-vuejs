<script setup lang="ts">
import Button from '@/components/button/Button.vue';
import useListProperties from '@/services/properties/useListProperties';

const propertiesQuery = useListProperties()

</script>

<template>
    <div class="w-full">
        <div style="width:min(calc(100% - 32px),960px)"
            class="h-18 flex flex-row gap-2 items-center rounded-[20px] shadow-2xl py-2 px-4 mx-auto bg-white">
            <svg data-type="monochrome" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20"
                fill="none" class="aw__s5t3nwm aw__s10hnu9l">
                <path
                    d="M18.2798 11.4399C18.2797 7.66239 15.2175 4.6001 11.4399 4.6001C7.66244 4.60018 4.60018 7.66244 4.6001 11.4399C4.6001 15.2175 7.66239 18.2797 11.4399 18.2798C15.2176 18.2798 18.2798 15.2176 18.2798 11.4399ZM20.2798 11.4399C20.2798 13.5439 19.5432 15.4748 18.3159 16.9927L21.0952 19.6812L21.1655 19.7563C21.4922 20.1438 21.4786 20.7232 21.1187 21.0952C20.7586 21.4674 20.1798 21.5 19.7817 21.186L19.7046 21.1187L16.8901 18.396C15.3881 19.5745 13.4972 20.2798 11.4399 20.2798C6.55782 20.2797 2.6001 16.3221 2.6001 11.4399C2.60018 6.55787 6.55787 2.60018 11.4399 2.6001C16.3221 2.6001 20.2797 6.55782 20.2798 11.4399Z"
                    fill="currentColor"></path>
            </svg>
            <input class="w-full h-full outline-0" placeholder="Find real estate..." />
            <Button>Search</Button>
        </div>
        <div v-if="propertiesQuery.isLoading.value">
            Loading...
        </div>
        <div v-else-if="propertiesQuery.data?.value?.data.list" class="grid grid-cols-5 gap-8 px-8 pt-10">
            <div v-for="item in propertiesQuery.data.value.data.list ?? []" :key="item.propertyId"
                class="rounded-xl p-4 border border-primary-background duration-300 hover:shadow-lg hover:shadow-primary-background/40">
                <img src="" alt="">
                <span>{{ item.title }}</span>
            </div>
        </div>
        <div v-else>
            Data Not Found
        </div>
    </div>
</template>