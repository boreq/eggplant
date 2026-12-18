import Vue from 'vue';

const mobileThreshold = 800;

const mobileQuery = window.matchMedia(`(max-width: ${mobileThreshold}px)`);

const state = Vue.observable({
    mobile: mobileQuery.matches,
});

mobileQuery.addEventListener('change', event => {
    state.mobile = event.matches;
});

export function isMobile(): boolean {
    return state.mobile;
}
