if (!Object.defineProperty) {
    alert('浏览器版本过低');
}
var vm = new Vue({
    el: '#app',
    data: {
        clanRankUrl : "",
        iframeHeight : 800,
        server: "cn"
    },
    mounted() {
        var thisvue = this;
        if (window.clanInitial) {
            this.server = window.clanInitial.game_server;
            this.switchServer();
        } else {
            axios.post('../api/', {action: 'get_data', csrf_token: csrf_token}).then(res => {
                if (res.data.code !== 0) return this.$alert(res.data.message, '加载数据错误');
                this.server = res.data.groupData.game_server;
                this.switchServer();
            }).catch(error => this.$alert(error, '加载数据错误'));
        }

        window.addEventListener("resize", () => {
            thisvue.iframeHeight = document.documentElement.clientHeight - 65;
        });

        thisvue.iframeHeight = document.documentElement.clientHeight - 65;
    },

    methods: {
        switchServer() {
            if(this.server == "cn") {
                this.clanRankUrl = "https://kyouka.kengxxiao.com/rank/clan";
            }else if(this.server == "tw"){
                this.clanRankUrl = "https://rank.layvtwt.top/";
            }
        },
    },
    delimiters: ['[[', ']]'],
})
