var vm = new Vue({
    el: '#app',
    data: {
        bosstag: ['预约1', '预约2', '预约3', '预约4', '预约5'],
        subscribers: [
            [], [], [], [], [],
        ],
        members: [],
        group_name: null,
    },
    mounted() {
        const data = window.clanInitial;
        if (data) {
            this.showSubscribers(data, data.members);
            return;
        }
        Promise.all([
            axios.post('../api/', {action: 'get_subscribers', csrf_token: csrf_token}),
            axios.post('../api/', {action: 'get_member_list', csrf_token: csrf_token}),
        ]).then(([list, members]) => {
            if (list.data.code !== 0) return this.$alert(list.data.message, '获取数据失败');
            if (members.data.code !== 0) return this.$alert(members.data.message, '获取成员失败');
            this.showSubscribers(list.data, members.data.members);
        }).catch(error => this.$alert(error, '获取数据失败'));
    },
    methods: {
        showSubscribers(data, members) {
            this.members = members;
            for (const sub of data.subscribers) {
                this.subscribers[sub.boss - 1].push(sub);
            }
            this.group_name = data.group_name;
            document.title = data.group_name + ' - 公会战预约';
        },
        find_name: function (qqid) {
            for (m of this.members) {
                if (m.qqid == qqid) {
                    return m.nickname;
                }
            };
            return qqid;
        },
    },
    delimiters: ['[[', ']]'],
})
