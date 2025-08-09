import Vue from 'vue';
import Vuex from 'vuex';
import axios from "axios";

export default new Vuex.Store({
    state: {
        comments: {

        },

        User: {}
    },
    mutations: {
        setComment(state, payload) {
            state.comments = payload;
        },


        setUser(state, payload) {
            state.user = payload;
        }

    },
    actions: {

        commentf: async({ commit }, param) => {
            const response = await axios.post(
                "http://localhost:8080/api/comment/post ", {
                    token: localStorage.getItem("token"),
                    refId: param.refId,
                    parentId: param.parentId,
                    content: param.content
                }
            );
            commit("setComment", response.data)

        },



        regiser: async({ commit }, param) => {
            const response = await axios.post(
                "http://139.198.191.73:8080/api/user/reg", {
                    userName: param.userName,
                    pwd: param.pwd

                },

            );
            if (response.data.success) {
                commit("setUser", response.data.data)
            }

        },

        login: async({ commit }, param) => {
            const response = await axios.post(
                "http://localhost:8080/api/user/login", {
                    userName: param.userName,
                    pwd: param.pwd
                }

            );
            if (response.data.data.isSuccess) {
                console.log(response.data.data.isSuccess)
                commit("setUser", response.data)
            }


        }


    },
    modules: {




    }
})