import { sxT } from "../textTable.js?v=0.86.1";
import { N as h, Q as currentPersona, e as errorText, S as icon, z as personaById, Y as formatCount, O as iconButton, T as replace, a7 as revealNewest } from "./idle.js?v=0.86.1";
import { r as readReply, C as CUT_REPLY, b as isNpcMode, c as isCharMode, d as openSheet, e as countPicker, n as notifyTarget, f as radioGroup, S as SPECIAL_WORLDS, s as settingsGuideText, p as parseQuiz, g as parseSwap, h as parseChat, m as momaLabel, j as settingLabel, M as MAX_INPUT_CHARS, k as symbolKey, l as settingOptionLabel, T as TARGET_OPTIONS, q as specialState, t as specialLabel, u as ensureCardRow, v as addTarget, x as getRelations, y as saveRelations, R as RELATIONS, A as ASKS, P as PAGES, H as HELPERS, z as tapTwice, B as readCurrentReferences, D as ASSISTANT_SETTINGS, E as isSolo, F as templateNote, G as freshInput, I as nextInput, J as matchBits, K as bodyHits, L as entryPoints, N as sightNow, O as watchTarget } from "./ball.js?v=0.86.1";
import { N as NPC_COUNT_RANGE, V as normalizeNpcCount, g as currentCharacter, O as readGreetings, Y as getJob, ak as makeShelf, a9 as once, q as oldLocal, x as dropOldLocal, y as report, a1 as startJob, a2 as watchJob, al as sendChat } from "./chat.js?v=0.86.1";
import { e as getSettings, d as saveDraft, I as rabbitFace, Y as rabbitSurvey } from "./boot.js?v=0.86.1";
import { t as trackHelper } from "./panel.js?v=0.86.1";
const PERSONA_WRITE_RULE = sxT("nnW-8coHdROUIncJ_CPZftB0mG4IVlU9TQ67Hwillw8BaGeGf98OgNd_V4NsQPgQv20hJReS6F6U1gh72OPJsSDQpZoYx96Jr22XP5A5M1Ie0c0AS3la4DmCvgXWNJ2nSe5WuXGLNPidvQY0bgeMrmD-RfjmLnptyJbk3ZkdGEstLMraS4QlGgUpQRqTav3bFGQhrI64WTzYXTyWBfJBI2pUYl16_UnP3dJ9sDpphEKTiv977NYTPJpMNV3IEZDoRTunx4FEBYi7TDcYDdjsMtqO_sJ68mihbuuudHYjwbBzhV5xO6K1VHK-TGJ3ynIW1zqZSaLx770EWbvf2-WVpsf_xc5cpQN7mitGy10bmUtwVEOcOZ2lAGFXfoXuHuJ_dozBZ3VSNyGrJJoe5W9G3CV8eD9d85Li9raImYy83FN-rRO2oRpjLF7cc8h1Ruvum4L1Q9xeY_-Yz_r_AIW5F5JRLQUbdmH7lG23Q27L");
const SUPPLEMENT_LIMITS = Object.freeze({ parts: 400, partText: 30000, total: 80000, message: 1000, log: 10, logItem: 1200, snippet: 2000, storyMessages: 200, storyItem: 6000, storyTotal: 60000, recentMessages: 100, recentItem: 2000, recentTotal: 30000, edits: 6, fixEdits: 8, cardDescription: 6000, cardEntries: 40, cardEntry: 3000, cardTotal: 12000, cardParts: 60, cardPart: 8000, cardPartsTotal: 30000 });
const SYSTEM = (sxT("22bPLqY5X7tph7QFLttwLj2qeabQjzL7dtcpQR3FBOzckiov3EiptqG9pT34hTNyXDDc9Vtzll0d5OPDPAb-pKDxbIoGrCsMBuAZDIpTu4KYC8VGSsUKZrCMurDWoF5D6ujtOh7vQxce5-TwLxhz3sI-9VcB_gQWGr__l_b-VO901tv1hWkwvZ-8H26xowOZ_NIDGS1tZOQYUlus2yVvI2_AAqs2tK_TJAM0t3Wje8ugEuYzxdtbQIsvnEAWMExFILBpzDyfFJf2gxwHfCzIei5N8SEHc3p2hF_mKzs7OxQueiWlbNgUSXIMLwAYKhJpZjyiQfAQs2TPkhcd5nt6rr0byZhpd3DZ61NYPS7McwmqaWg85c4IDaG3RJTtOXnai3jARazsF33hZ5zKozpbYWkLrJXrk_yfyPtbp4xjWhQuNSgk7qmGdhu6v30y7u69QbKBbMHdgyS_9YSqUVYMmzcwvv3BWK9E471Opi0mkER7yUOJihsyUSRzD90JbzjTywaRlgO2fdSssEvQaEuBgSlYqHAQ3cuvy1G04BfLXQdPn8lxpH7klIFse6ppW9rJBMZImCZ1N4uqNXMPyobPiO752XNktC4b3pSPuFB8hMeA9psLERvnksBSSMoChBxtJPraHjsD073O8QyjWyRSWD4D-TXXBdlLtd85vFCgddfK9i-6kPFw0rlfC0B0gmADQDg0OIado6XAyOvxnru1tzLH3hF-TG80yWgp9N7yYlWQYmRoH-_sLMfkj09jZkE09Tjlv2AQR4e-VR4SeYlEZVrx3ds8qYvqCsDW7g4oh-mjsQozcbJi75c8gi0YTaL0rrAHANs6SYO6qIJjAG_1nh4FvJfp1hajvBHxuPXx_vx5It93nhFG-qJ-kBowMqyJLPDz4xGhrn8QOB5Aqnb4qQvTcAtP5ARh7H1F5BZ-8EtomH2MIOm-dePgY45fM2-4iHVYNZOv_MEpAzBhLkX4_hFd7jQo1bsZZj5TTbkZIBd5pGeFAlOZQLn-RzkZMOvpOZI7E-H-XK_8UAhDZjaVB7BW8aZHAqNoHDNMSRVuBZvfS391IWQ3IyF76vSHqa3DU-Dco2KVqlaM63mB3iu-J2YDJQwux3H8GK-YJiL98pLAF2upCWV7SnGE7UMu_blOK9Rxo2n4oCl0YjRuZQqPg99Y1Gu3GADf-CNhKoosc0jp1jY89ofIvKRv64U-9JwDjz872G3gzbrUOrrd9oS7PbAip9Ev4nXeNzjTjLgjia_KeqWVHM67bwjkjVJoAzfBN0BDU-4PJId2vwJ6-CCu--zY2I-JnoT9RE_b7aKwxIm5ugs54PT0yzHuzFmTRU49igetVwzLkBgPil05U1QLFInXryKR5RLlSne7Jubnfl_wER-F0jzHQvKtatvATyhQuBJ4HMBTOYR6QZ6OIHNZa1dz00Io6GVoEvK2lkv6zb5RVZtU38YJIdtaguOfI7GQLsaNxBse_DYaiSu_l791LQUknjkY1xH2sLo2_S0lsDu7R9fQmdKzopjiHe8VuvV_oILLQ-ck1JpkJnM2aZm8xY37XKO3xCIhX2cyMqCSPGxWnGDKR8bLAxm4_5Y25RotnkvwaS5zwFygkFJCSUH1aAIkBtkXhlYxPUhXCLp4X2-lwkeynkuZObenhbYA03Yb4_WQzGL9NleQ6t_2lVlIvjjg232103XmEZkwa9t1XN3oQrPa_tP7Re6LQlH1h5rR3zlkY9eEb5yZEanDnuvKY55b0qb6R6ckbgF1THIvhC2vSP8eVkzbuiqpF0gOwTspg3lLATJoI3ezhDNmEZDWrtx38JT2qMvvuDnRhEUzo-5yXnsGBaQ6CNPa2C3u88-GU_ijKQdSwdyJJHWsP4_Am7vh45RBCgr1sY3eeg7GeCHTFtz_KH2TSN7Hx_z4edQpeSBOYRYMTsB3E0L_Btf1_hiYQslYcVOgNQ82B80VM478NT8ajpHzrg6gcADwwXBdKWz3e-IMlon9Db-bC_NbdTZPsZgl7xHQecWz2fOf-i8gTc3otalWDCuUeClBjv9NGXmkB5LFhPnCH4z4QCU7_pZ1Jru2R2iVtP0w_ocD04qiKgKLXKo2yMG2_R4QDWVt2kdya9z3sIPiz5IdA-b22aLhbmjc28l42lnuad8gbGloid0-bwfNfyULOpWZEyFe4a_B92WwM6Nxkuc7WapIJlD3tAnV9wfs1wompsc-eKJTMtnaZ_b1rDLJtBEdnbAN1uduiw0UGsaA0LJnXp_06ytI9A4xkKKDQ99n-8djVXOWtUp8XC3g8AET1dAgKthQ7Jep46wRMD0u2UGfQSA5sSyeujmk4iDvFGtGS3FfFw62HLyEKW2BI1_9kZQa5zXO6ccVUHWKnGsu1EYZBP8VroEaXSg0AA3RmGTOV7PwJZDCGYGD-0JhDL6G9YpBZSDv8rLm_3xop6h2Egz7wQVaTQ8PxSsS_dzHqbdL_wEy39COfF6WsNVIQMtO0BTebUj_oupSnkzwXT1TblIIviZi6J0kOa8qI9JvrnNBfxt2AvRSpRIeITprjsOkImXfV_2bgneeoxaYJn4Wg9LyrWa91uYufdgArsAGW1moY7M56rvw-aJpB75aIRGR1BgZDPaJNqyW7zqkoLYuyS7GM0M-rwZFaXgTSGIHACqVDut4JsX6FjHgBpZ0NS7aBkc00lxd3IS-r9GYl5pKsPCY67eWDx_WoXelmxJA6P4mc_8nHyBGr5LV5R60WErYNX4AhWm0Zh2BKjsySA13sANIckc25ult-VEjqY0yRXpGfYfBrwejtnXqcrkOZt4VSeZDaFG3VTeFBXQKdGkIK1S6BPqdaboJ2Grx0-99AGHsDFLh4si45xEIpdlZHbYCuaigq7csF8t1yAcIDARL4DlIJTMG4Lmhb9Sy5itsIh71Sw-t0PX-VGQuacS1_FEFtNnmbVLY8cccg-MRjD5OC2RqzKWf6aMLcZgD2WOLDfSHWtjeedqxPFo_H0xhg8TvTLehxweSR-rtUtZV-p7azeczCrYufPSSz9HJ2yWmmU-DJPhhcwej5FtDHCuos6cTq8OZ2AnVtimnYwQd2p9JcwQkbDiJcr_utmuwzLgXcyXca_Nf8vCh7ur1PY7Et-5iyRPFVSaLR7ELhs2-muaYMBiLLXcm66WJqaQVA8N8AJab-Rla6qCNcrxdK-Fw1y76iadvuJFEttnuR0U3SvJoj3HzQX3T8WJdcYNyQh1KNTYLqYR8N22oRw1epf60tjjB4hC7Hrnzv-9IXDBAvtXdoRYEnHmz89TbXE7bXM9jpvaDiRv0eEPc6f3Kjnhw3Xl3uivR1R1Mfv4g5mEG_y18ZHnUsmQ92CNk0of6U-ZXImHxnJaeQiAYmabuqcGP79Rwowo38adEzZ4xjNeiWWq3vtkE1Z5rlxnGC5Za62eKVgpZ5N3Cs6mKH_S5ZRf8YpBiRL6OXQ6kD_QcgSPMhExjZeCSQ_7W0TIC6LdKqii6WH3VwXmKdFnBJQhKiJjhgRbjBof6Ug0pcS7vcF6JCxLSMDxk9y9dGvjUduag18xyDgPdR1h_G6p1BbF6L8RpOIOMExeQunwdBDX0aDs8Mc84tqhgLsgUz2cM-PYwVHADsEaWEnsIXzbwMHzc") + String(PERSONA_WRITE_RULE) + sxT("h1QfR6xu07cMUa5b0fqRTpeqYioN6SmFo5wMjgno19yao7RPkwFwt0qzqbkddBdu9yrwmIbkESTk2s2sqpkwWjkC_txstwEYBHXdW8aOMBfGOgWqSIaJNr1RScqka0qQSKF7WtXujXQ1cU5Rk6El2rwe5151jlqDSm_1JqwTvwtWBW5UO7krLsfnZxrw3u4ZfSmlirW1BnodZOsltruzJgWXnMszfWo8P14Do8el6qROoLddAEG7oUUv0tCEBZmuvEif_v9bdVcC2f9Z2k8n5V2tq-qScrdJfAzqkZ9UKQNfNQP_YHT0GAGAgLBI88WOzyKfkyQAUUbniqNa5rra7WysmsDo7tUt0A09uXP-UJaWJ5HdBfgK3G748kOueDW-Vb4XOXUV6urnctkmau9kiQLwkL-h4c7blP25l7_2hk7OmyHNFTvCRVFW81KG0yuQ-3B69jH7QekP4H6wsKAleYd6q1hIoS90MsETTc9F1BXMzAhGlSVqfIMKSPeiKVns0cJU04o3Uv-grMJSle0zeWlj52Cocb_HtddDAyfq-fx9PEqPNazXrrOsT2jTB3dAtulugnEYCsCbg2K3MUxhwQ7JfBbC-bDM9faI0FA6yYIITQ2YApf1emg5Mg9xf8D9C1oIdKwJi859lYHag-loD3h9FjZaK7oFQ7wkX2XBZ_B0QrPP7oj_AFB4_i207EhCXhf8C4_4ECD5l5ql4X44IGvUWlvqyAcOFdgrZRd_bXNeaW_GteoCC5Jd9iGdxV3qQOnY_sJYJMIqsPjaWRO5CMZamciMFerWm3oPGaDpCpcFwaUAoXD1AJjHdl2otI"));
const CARD_NOTE = (sxT("HuDzbqUZdfGm_SLN-gGo8KSNbrLBoZAnzmcFlbMRFCY-XdvZQPkAISHTIJx-e7XeoyDdHptmAXSmMBHaj4QKNYs18zxrNNYslwe4TzF1YZtVwk-_-TLRDZYfMXWznt1cv2pk5b6Yw38sFqWIYWpHxuIHYQVCStj7hEePfVTLm-2lZnfUwUdEr-TkqpgdCS5GeXECyZlO06MqnuiZmL-fMW0GgX7AI9hlqJgVdgsshW0as9x2NAFIlUzbQ7-DFp_Vg5oP0hAx30elu6qNOKfy0Fm27IpMyQPe2L8lIN_6t4te-vga5EflVK1abIdh0Cpynghyw0iKi2vYGPnLJ_yRAY_qx_19fx8KNyf-dDSjrLaZW7fQ6RyAKuh5HB-NRLW63LXjegJ0mMIU27fzQfFwcy7IyuUXwchTKzgme5Kv4WAkd9M70Gt6AdWgcjnjkjA6jxz2piMetw3LV6BpLl5HpsfcJ0D4I4qeEMSaGs2NsmbhDIdukgWvak34FbykrJsPT2YNXK9eh8yAFARo5B95p_eEOtdYoEw5ojqdM8cBbJPUWNbcZg9-J8vDMS3SahdxMKJjslC_bGzQQgYtUT8_QhlgIhSP1_ssfpnkak5eYCJz6ylxWK2rzljue4VHSXqHeRzH0ZFZxTCnrRga51iaI7u3YEhBt-_Z9WbB1vXOQSeO57xrKKDYWRSVBgx1Y2m-MiNmtH_15AgtyuARaUOvNXakW-lnvtF61-BTlOSuM97"));
const CARD_EDIT_NOTE = (sxT("Y3LTteO-KsdA_cv0RZijyJBdd2qWKBSDs3rCsn7Zue-m64TUCnV3m_IuW00TudcXUclx9pvYjgexgZ6x7YtsQ81HJQFiAgPZZQsoxd93Zgmckf15jk8JwH3ShB4kH9lxyqJJ7Ti2jggaQsT7vkqguN8-4S_VrnaqeZLR9wlCaXSsaqzjQmu-YGzk82s3TRCPKXgyvO1s55RpdvgJu4EIQbol7fHM8D1hscA7cgzKnxDmOaXxvMkQLC9odVmzFWxLlcbM0DiYZ7WN-mUiBqKb-_6H_WQEBUWYs80LmCWp1FbVBBiDqUjcUYMgkwr80-JVk5wrx3J5NhnlsD_hdmNzWl5MhwlMon4aqjSP6f5osP9W0svMB5AYAnfWGM9dETfDatq9oOM5hcgM4D_ArhJygzuRaUIrS9BDibuTH52dPZpMjmfW2gGElmFEhvYxf21fjw7jeu1yeknGEk4VmsYAhODQfk2N9t4NPE4NvGydgNFZJVs7uCCB7klHWtKFr8m_BIy0NrU7aICT0AuTasIdRdq25BFChGJKVZOdEBqkR62OEAkd3YXcjQ3iwp9y5QQqspDJaQgv9LzBBWH3EyMbOOqN2fKCpg9BEYHSplkzNwAcefaW9-v1hphP2u_rzNeovkPI_GwQqHguvqZAWTl6nwPVft8UB9JJ1PYCsd973ApnKP_xR4rraxDhXu9JvvEC-SNIIz-isHRUwZoEIyUGC7gvrEj9aXxsiLmcbJaYpZ3AWS2PmhRwLeu9XjW9GQAOWHHwzokrbESs-YFnSFEWzItUD-wr_lS7y7uJTU2PTtTtLYzGKFdBmaeZ51vuTjTqeQQMpbY2CgUb4jZEkul37ymm65pTGU_WIKnXAfZSKzdAmhPEpesI5RSk2_EEulHPb0IewwT3d7lxhJuLI9Et1PsUR00rI8p6j_iIfO2ssa4tDiGPaZ9DxHB2YL-hBojLcrJIUHMdTqkeXO6x72KzdSjY2woQ982hNd8bnM9P43jj6x73S5AWTK5uokBqTrUizsnx7uOa8mUxbKWr9WuyexKqroKfQos57gwFs42K2xuLBSt2h3i82YaT9VUiEUUSeWIXL87wGUeVlmVfRA_k9fhaLagnj6nhWC2G9DipUzzVz7sRK42rl3SmbuD4O1NQMj6_catzi6SIoXuyvPXo3yDqLX5P50aeTr5LqAMACr2FrFgqSy32U7SyzPzxyNYaYWAdK0dc_U7xmpMYL_tEIjuVgSqKI9rbpdPUOK1Su9moKiVu7krxf5e4uiRXmY8RoHlciXzcVCiSjB3lemjE4CTEXtLu8eFNPK0cf974vntRC5Pmb7WU9Hruo6FBDk6xQIBIBYvU8lf3r627mTexn_mb0Y3Mci4m5lElSAz9cmcuI-tuDC5MDP1uGhve4jeK4XVazEz4vVlrOE-IEVSdnnBUruQSHpNmwxRvol3qFoPRLDHREbA41c1_cbh2-oUtAdhU6shXcdG4orbnkOIvD9BjXLls1vcjKg9BiLxoRWemTqkV8GYRJeRTT_j0-b_4qdRqaIECRXkK93CtJ0gXNrPtbVk9CwsT4aTbiNp__C4Z49BbFxkgMPqkNi6KjgwsAP76XrH7itTeE4"));
const CARD_LEAD = sxT("71cTTGo5l8YN_AFoGlgVvlXGY6t4QO2AwjSD6w8ujfcAmd-Of0qIuL7rTxL3hhndRX54MYJR2QtlK0KmU3vzQsmJcnm-a9MacvahLytM1---lZyuyryXb8hh51PFUCbgJtrr4CB1J2xjUqHU3hNpt2ADkbeIJ2g4RDZ86gccMmDbyTjxXs8m1FQyUB89Cxohee1KsXSQHt0XC1MWOgbyKl4ZjBt4ZcywztDY1lAOjA5Uig6Hoom");
const LEAD_AT = SYSTEM.indexOf("\n\n");
const CARD_NUDGE = sxT("PH33Rb244qyeVn4rldw1uTZ8sdE7Yvx9CwHymWPxgzbE2g2Aoa8FA44T2aLnnLofq2ALcF3HByMndResvDM8peBRp2hDLAi8re_cS81JRmlHfZ71wGOOIgzspp8wTYPSQO_Yz_Gxg3e39IJNDHrWpdRhzahtS4uR7FWRqWLhLfS0EfT0ihC");
function toolsNote(tools) {
    const list = (Array.isArray(tools) ? tools : []).map(tool => ({ name: clip(String(tool?.name ?? "").trim(), 20), note: clip(String(tool?.note ?? "").trim(), 60), where: clip(String(tool?.where ?? "").trim(), 40) })).filter(tool => tool.name).slice(0, 20);
    if (!list.length)
        return "";
    const line = tool => (sxT("XOk") + String(tool.name) + sxT("Xqk") + String(tool.note || tool.where ? (sxT("T67") + String([tool.note, tool.where ? (sxT("Nl9") + String(tool.where)) : ""].filter(Boolean).join(sxT("sF7"))) + sxT("Tz7")) : ""));
    return (sxT("4o_kWUOIx8q3tnDcdW4FS0BytE3OinLVqXOH_HB8uvZD2f_yWooE7gGy") + String(list.map(line).join(sxT("4qk"))) + sxT("sp7e8nCEOaosuJcywMsBis3x5dLdHQBv1rMepETarkMv-vTHVHJd-NCM_oapqv1LkR0Hd3rQ_PC__FwZ0ziQ3OIMymmhVLUz3gd6qPAArHv_yVH71QDQEGK6SSxc3o3ngam0zNlsSQa"));
}
const RECENT_NOTE = (sxT("3U5kccCxTrCG8O7sbChNGve5LsYGr8V-NPSHATkauzPRcQFrPm1kMIIoHLmxhx6motmKr99rVqCuMzIXSbLus-qvovi5i9QVwO4O85mfSNtGF5D4tjLZMURdoar13xXiTuQdU_QwKdUDDNPqxQbQX7kFvwZffp72L7UqL-uE_cvSDtthkbKRIVxVwbC6Q44aXo5g735FirRa5vgD3nJ2lMhHqhFjY9v9zFRPgsFUnfRiYBVJpTXMXU4xqy0QYBRiOCr9A4QAvgK63pQWu8jfDj4reDgZtNfgZ7ePnv_XRil8ursHaCFFqfwNLZy4vW-vOyVe-8LgxRc5QlGUC-TW1os9aGwLpJ8hhmPfBPmi8mOUua212crDSaG_ZtSRuZDRVjrZNBB6_cEMfGOM"));
const STORY_SYSTEM = (sxT("qhPGj_t7ZtEtURM0UCuCj_d1xLEA-dGc6vDt3l-qquCsvbZbdaLjeMAHLnb-b7kbV6WNJF3a9dGvbTaIvcwGwkUl1O_HZFdcJF1DGy_3XwX4NE2bF8t1YGPwBZT_3anrUykLpHWoEX6YRTfnjozPS1N7596tYJl0c3cwYXv8x0DL-4hLrOkG8B9rsj_9bYeDZOqxD7DGKIEtRkxO9uFRkzN2XdPtXUTLT6aD76J_91B21Png8_we2xloZncuf0y6xJuejiiZIm6HdXIK7QXVZFXAShM5ICp7fQfL3NP4SwDU8XfCD-kwVYRl98c0eLA_0tYuwmKb5ViuRqMBB0NKQVtmC88Kj9f9OvSHpZpjXyWtosFbP0pp4cBU6HLrVnGo6ddqJA3KTTI5-u0FRXO8c4sLlz-YVpYnC3wdkg1batxMlrTlhfC3Fl2KFVI2kOXGKvZ9DhAMZRexeAq6LR5op6vK9OQABk5tkwyrewLUyMIRf_O_N_F6CiuuVkVa6-HfK0xZGUfuxhtQQBSACCa2AshNOiJ-8BBm4c8BplbvTZwljLZXUgpxDzncOpig6aUU0j-p-9xH0pYQCuKjZeT8Ro-qlwtDRV7ZvWgqVC-7lLBCNUE3H2Hx0YSj09AkQ9DDNPXFA6jTJRv3xOZZtp2OHvtBzQYZRUijiOM8KifNn4uNkxUPaDfeUJIVSGCgUq-tnKXieKdlWhsdFzJv_LNNw-umgAw2U_UQOHMJQePPD93noEluOBgQmqNs14y9PYMNh3OSt7wzHI5_lQOZrehEttkmlDIPGdmwpkWA7wJKjfJtwqEbuIpD9oEm9NgQYoAqChlSg_J0NESX4BH2sUnJvlnfdSctSUc7q5_6uDZtTLMuJCKXJPrXtyzvbrOOKsI_-FlTfJeDCXyGz9U5PR3I4yngkDSW6W_9OUSv1-bmJMcJeCo1Wcdi9OrG7pwkL7Hj_NCRpH4dLsNqxqLdDAkRH0zCHRKmoXd5i2y2pMe1q3Q9T6zXwc13EGCjahHXAqVq0LXqYhMpqGDq5raWDtCHXXgoWUWtQfYTnXY6HmIl9OIarBzDpzBvWf4Zm6bmamvAbqKH0sFT0gfBJapmBDkapUgRAQZ_yAHOic9fqYMVuUO8JY4C_SxkNpPuAWkx6Zm2sKGl-sfD2p4Iff2qQUE66r831ozncL-yEzUvFWYfVta8xqGxd9fOBTFw0Z2Go9OcB0ErkpyuXU6uVl3HJtUjgXXpO9XIaO4HV6ErsFD77avlgu5bUU-5D_cK1n3WhLbAXgYATUSTsU5efWoFnlFskUjkMHm6KbTGitpiu-eRUS1xpdnbauIRhzGaIJp3YCxJIS3cGmmx8GHOe6w9pJZs23FZOHpCOl1YV_zfcdkrRRbCsijf0TGFmyuySPfSwo2ltv7tDaPanIsIvVQNoK8neEkrsEO3hbMXa-3agHnP0dhLiUTD2-O7dJM8bOLd-pXvZWCsHxMA5mzr7c5P9vKrfNPl_IGyYLrQD-KG23Z0lEHVXlWQCeFefb1PuPP27jg7bMOvae4_GHIBBpAU4vSb9VgOxk0Jm440LdugS4GE30zfF0cR9RicA-u5XYcoQyjlmQZtI6mmXNHylZMTv01xNjAwkYYQc49K-V1kIGEMeDgbelcZdPCCEfr6s_7iXVGYwSoda3O-wZpuvYTMicpVCHeO8klI02rLV4NhASUEjcW5AIgIo64GHqo2Y7_7P1xxN90R0-oecDZ3N8dkYYKzS8eCbxrJQYsN_hep08B0POQs5P4xiFdyq7PeEDAnQ1Ja_x_vvTl0OuK3zo6gR8TigbXFgUeB_7OijrdPTBX5ggTZL84lQU1yJnP9DNrx80d8Num5CalBM6SlvDLLAvOdGkPhinujq0Wp1ldHo4E0C6uw3NdqIrWHgHGd-k_wsPaj7KCMMYmJtLB3pnCrudtIfqACKT7ZKgagglVvZJxO7JLWsf9Q3DsMzF_lR_NzxfCwCfHZD0vz8_In6BHgMldoyj8eJCGg98BbezK6we8GL9xXD1IzUlQ5PfrZYLVxeowvxqohaDLhytE_nuZ-sT1vNzr_9FwGmXJl-ZpxQGGigvWskk-4TMT0evoxo2jMw3njOcb6MF7LF4Gy3ltp8_f_19z0hiZrTB6yX42MXCMF8Mo1iAD8HxF3CVxpg3eLm4OqwI_SFehqqxAkpoDHyWD6FdT15ANhTpHWBLOGXuyOcZZ_WUnK") + String(PERSONA_WRITE_RULE) + sxT("XcHNoxoiOh1pYwT6iKsh44mIuI1cQA9yn8VsP38AAhEHxAvOopIrfqcwGcUxGFZ87zxMnOr89Wf3jaLqzsnp-EtfYzT-uoQOUSglbvkpe8zL6MicYMz74_h2EkHl2PflQXx7rMcpU0tiC7v9bPB0YTj3RJ8Z639YlfqXuHpVXcNZ0RdPy0GMu1tIpIEvpVZ8uX6MgkRjznqbI-DJtpfFxoygrYnRdLxzD7uHjq_4XGT-3roYTVtdSX-xCq8UbQQP4Tik0Z4qew3zLxV5VE9qvicykqzPif3mYlHHMOSka253mqpOA5T0qc-mb_peI0g5c7SHBHjSKZZaU7GfDOJZIMHSNInZw9SP8RtmHwUTVNYFpbsn_4G7NdWgGaXtvWN6_tz4lVUpQi-gzSMHKJPuUDTSQNLEMh7tMwPAw0XFWiu659tu37TmEEpENj0np1gkBLrAFKPY48S_pHBw7I0GQ0MyibBNY_gVbHy5wZOhqX4jn5Ht0kT3rJtC3B-prKwQ7nFAEUpQ8LcYqqeCA-btAXwZvenhe5NIZ40CYuYGXYcFXvge9lS4xIv5zzvfe-rvkqrsTqJov__IHrs-IkiZJEB_GZVXQ8QflH6V3nd70sTxaIs4J_XaDmPB8LY8CoNG_-5EAkCZzoEY96k0Sm9eQCR6HnPaU_-nYlKgPl6d73tRYfL0Hjv_xRBByYYbfwyhIGuQViY7ZjY-kMOg4KZdGv9KRWHmH0x_5Pw8aFTZyqxFCWGMGa58XVcMfSavKE64YQpsWw0u"));
const clip = (value, max) => String(value ?? "").slice(0, max);
function fitParts(parts, { empty, long }, more = () => ({})) {
    const all = (Array.isArray(parts) ? parts : []).filter(part => part && typeof part.id === "string" && typeof part.text === "string" && part.text.trim());
    if (!all.length)
        throw new Error(empty);
    const list = [];
    let total = 0;
    for (const part of all) {
        const size = part.text.length;
        if (part.id === "desc" && size > SUPPLEMENT_LIMITS.partText)
            throw new Error(long);
        if (size > SUPPLEMENT_LIMITS.partText || total + size > SUPPLEMENT_LIMITS.total || list.length >= SUPPLEMENT_LIMITS.parts)
            continue;
        total += size;
        list.push({ id: part.id, title: clip(part.title, 80), text: part.text, ...more(part) });
    }
    if (!list.length)
        throw new Error(long);
    return { list, left: all.length - list.length };
}
function storyWindow(story) {
    const items = [];
    let total = 0;
    for (const item of Array.isArray(story?.messages) ? story.messages : []) {
        const text = clip(String(item?.text ?? "").trim(), SUPPLEMENT_LIMITS.storyItem);
        if (!text)
            continue;
        if (items.length >= SUPPLEMENT_LIMITS.storyMessages || (items.length && total + text.length > SUPPLEMENT_LIMITS.storyTotal))
            break;
        items.push({ who: item?.who === "user" ? "user" : "char", name: clip(String(item?.name ?? "").trim(), 40), text });
        total += text.length;
    }
    return items;
}
function recentWindow(messages) {
    const items = [];
    let total = 0;
    for (const item of (Array.isArray(messages) ? messages : []).slice().reverse()) {
        const text = clip(String(item?.text ?? "").trim(), SUPPLEMENT_LIMITS.recentItem);
        if (!text)
            continue;
        if (items.length >= SUPPLEMENT_LIMITS.recentMessages || total + text.length > SUPPLEMENT_LIMITS.recentTotal)
            break;
        items.push({ who: item?.who === "user" ? "user" : "char", name: clip(String(item?.name ?? "").trim(), 40), text });
        total += text.length;
    }
    return items.reverse();
}
function buildSupplementRequest({ parts, user, log = [], story = null, recent: lately = null, card = null, tools = null, cardParts = null, nudge = false }) {
    const { list, left } = fitParts(parts, { empty: sxT("hDBkJgwcO7g_KsHZ4DD5eGBAcHViZf1OWxQ7v9cICAHdJTkG"), long: sxT("yKOdClSr1aIV4W6dvzDfUcGe-ioVcqFGftv") });
    const said = clip(String(user ?? "").trim(), SUPPLEMENT_LIMITS.message);
    const recent = (Array.isArray(log) ? log : []).slice(-SUPPLEMENT_LIMITS.log)
        .map(item => ({ who: item?.who === "user" ? "user" : "xiaowa", text: clip(String(item?.text ?? "").trim(), SUPPLEMENT_LIMITS.logItem) }))
        .filter(item => item.text);
    const editable = story ? [] : cleanCardParts(cardParts);
    const ref = editable.length ? null : cleanCard(card);
    const withCard = editable.length ? { card: { name: clip(String(card?.name ?? "").trim(), 80), parts: editable } } : ref ? { card: ref } : {};
    if (story) {
        const messages = storyWindow(story);
        if (!messages.length)
            throw new Error(sxT("81eOoYh3YnIPvbOEBI_1Vg_2X9aZKWwkte2SJlU3"));
        return { systemPrompt: ref ? STORY_SYSTEM + CARD_NOTE : STORY_SYSTEM, userPrompt: JSON.stringify({ parts: list, ...withCard, story: { messages }, log: recent, user: said || sxT("WzIMB_f6Kn19XZDceqG") }), left };
    }
    if (!said)
        throw new Error(sxT("684svY6F_ooUjfORHlhZO4"));
    const plot = recentWindow(lately);
    const system = editable.length ? SYSTEM.slice(0, LEAD_AT) + CARD_LEAD + SYSTEM.slice(LEAD_AT) + CARD_EDIT_NOTE : SYSTEM + (ref ? CARD_NOTE : "");
    return { systemPrompt: system + (plot.length ? RECENT_NOTE : "") + toolsNote(tools) + (nudge && editable.length ? CARD_NUDGE : ""), userPrompt: JSON.stringify({ parts: list, ...withCard, ...(plot.length ? { story: plot } : {}), log: recent, user: said }), left };
}
function cleanCardParts(cardParts) {
    const kept = [];
    let total = 0;
    for (const part of Array.isArray(cardParts) ? cardParts : []) {
        const id = clip(String(part?.id ?? "").trim(), 80);
        const text = clip(String(part?.text ?? ""), SUPPLEMENT_LIMITS.cardPart);
        if (!id || !text.trim() || kept.some(other => other.id === id))
            continue;
        if (kept.length >= SUPPLEMENT_LIMITS.cardParts || total + text.length > SUPPLEMENT_LIMITS.cardPartsTotal)
            break;
        kept.push({ id, title: clip(String(part?.title ?? "").trim(), 80), text });
        total += text.length;
    }
    return kept;
}
function cleanCard(card) {
    if (!card || typeof card !== "object")
        return null;
    const description = clip(String(card.description ?? "").trim(), SUPPLEMENT_LIMITS.cardDescription);
    const entries = [];
    let total = 0;
    for (const entry of Array.isArray(card.entries) ? card.entries : []) {
        const text = clip(String(entry?.text ?? "").trim(), SUPPLEMENT_LIMITS.cardEntry);
        if (!text)
            continue;
        if (entries.length >= SUPPLEMENT_LIMITS.cardEntries || total + text.length > SUPPLEMENT_LIMITS.cardTotal)
            break;
        entries.push({ title: clip(String(entry?.title ?? "").trim(), 80), text });
        total += text.length;
    }
    if (!description && !entries.length)
        return null;
    return { name: clip(String(card.name ?? "").trim(), 80), description, entries };
}
function cleanEdit(proposed, partIds) {
    if (!proposed || typeof proposed !== "object")
        return null;
    const part = String(proposed.part ?? "");
    const before = clip(String(proposed.before ?? ""), SUPPLEMENT_LIMITS.snippet);
    const raw = clip(String(proposed.after ?? ""), SUPPLEMENT_LIMITS.snippet + 1000);
    const after = raw.trim() ? raw : "";
    if (!partIds.includes(part) || !before.trim() || after === before)
        return null;
    return { part, section: clip(String(proposed.section ?? "").trim(), 40), before, after };
}
function apart(edits) {
    const kept = [];
    for (const edit of edits) {
        if (kept.some(other => other.part === edit.part && (other.before.includes(edit.before) || edit.before.includes(other.before))))
            continue;
        kept.push(edit);
    }
    return kept;
}
function parseSupplementReply(raw, partIds = [], { story = false } = {}) {
    const source = String(raw ?? "").trim();
    if (!source)
        throw new Error(sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
    const got = readReply(source);
    if ("prose" in got) {
        if (!got.prose)
            throw new Error(sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
        return { say: got.prose.slice(0, 4000), edit: null, edits: [], conflict: "", cut: false };
    }
    const { data, cut } = got;
    if (!data)
        throw new Error(CUT_REPLY);
    const empty = cut ? CUT_REPLY : sxT("Fu0tlPIxDJCLNSBakO9_1pyuPQ4sPPlrwhquhgU3");
    const say = clip(String(data.say ?? "").trim(), 4000);
    if (story) {
        const listed = Array.isArray(data.edits) ? data.edits : data.edit ? [data.edit] : [];
        const edits = apart(listed.map(item => cleanEdit(item, partIds)).filter(Boolean)).slice(0, SUPPLEMENT_LIMITS.edits);
        if (!say && !edits.length && !(Array.isArray(data.nsfw) && data.nsfw.length))
            throw new Error(empty);
        return { say: say || sxT("Lv4hd_89rWIBqw"), edit: edits[0] || null, edits, conflict: "", cut };
    }
    const conflict = clip(String(data.conflict ?? "").trim(), 1000);
    const listed = Array.isArray(data.edits) ? data.edits : data.edit ? [data.edit] : [];
    const edits = apart(listed.map(item => cleanEdit(item, partIds)).filter(Boolean)).slice(0, SUPPLEMENT_LIMITS.fixEdits);
    if (!say && !edits.length && !conflict)
        throw new Error(empty);
    return { say: say || (conflict ? "" : edits.length > 1 ? (sxT("0zIBEVla") + String(edits.length) + sxT("IhDvkrc9")) : sxT("oq9hd_89rWIBqw")), edit: edits[0] || null, edits, conflict, cut };
}
function applySupplement(text, edit) {
    const source = String(text ?? "");
    const at = source.indexOf(edit.before);
    if (at < 0)
        return null;
    let end = at + edit.before.length;
    const ownLine = !edit.after && (at === 0 || source[at - 1] === "\n") && source[end] === "\n";
    if (ownLine)
        end += 1;
    return source.slice(0, at) + edit.after + source.slice(end);
}
const LOOSE_SKIP = /[\s*#>`_~\u200b-\u200d\ufeff]/;
const LOOSE_SAME = Object.fromEntries([...Object.entries({ [sxT("X67")]: ",", [sxT("4Kk")]: ".", [sxT("XE7")]: ".", [sxT("sE7")]: ":", [sxT("sF7")]: ";", [sxT("4z7")]: "!", [sxT("PF7")]: "?", [sxT("T67")]: "(", [sxT("Tz7")]: ")", [sxT("7Ok")]: "[", [sxT("7qk")]: "]", [sxT("lE7")]: "~", [sxT("4qk")]: "," })].concat([...sxT("2qFfWrLsbSEJbjROfEdPmU1BpdTVbrTW")].map(mark => [mark, "'"]), [...sxT("JdXxrgAq5KAA3rY9")].map(mark => [mark, "-"])));
function loosen(text) {
    const at = [];
    let out = "";
    for (let i = 0; i < text.length; i += 1) {
        if (LOOSE_SKIP.test(text[i]))
            continue;
        out += LOOSE_SAME[text[i]] ?? text[i];
        at.push(i);
    }
    return { out, at };
}
function atSectionEnd(source, edit) {
    const added = edit.after.startsWith(edit.before) ? edit.after.slice(edit.before.length).trim() : "";
    if (!added || !source.trim())
        return null;
    const lines = source.split("\n");
    const heading = line => new RegExp(sxT("AZUnSn17bfmt3-YdY0w9-gcakuAwj5YmSy6h8UHkDiirkvXG7FU_1XrCKJgXAw5zKQCulKk9G-IFxJfcGQ7FVAUnnxpd7blFQiXtudik"), "").test(line);
    const name = String(edit.section ?? "").replace(new RegExp(sxT("JFPWWjaE-S1xRjI-3MW964"), "g"), "");
    const start = name ? lines.findIndex(line => heading(line) && line.replace(new RegExp(sxT("JFPWWjaE-S1xRjI-3MW964"), "g"), "").includes(name)) : -1;
    if (name && start < 0 && lines.some(heading))
        return null;
    let end = lines.length;
    if (start >= 0)
        for (let i = start + 1; i < lines.length; i += 1)
            if (heading(lines[i])) {
                end = i;
                break;
            }
    let last = end - 1;
    while (last > Math.max(start, 0) && !lines[last].trim())
        last -= 1;
    for (let from = last; from >= 0; from -= 1) {
        const before = lines.slice(from, last + 1).join("\n");
        if (!before.trim() || source.indexOf(before) !== source.lastIndexOf(before))
            continue;
        return { ...edit, before, after: `${before}\n${added}` };
    }
    return null;
}
function fitEdit(text, edit, { exact = false } = {}) {
    const source = String(text ?? "");
    if (source.includes(edit.before))
        return edit;
    return loosely(source, edit) || (exact ? null : atSectionEnd(source, edit));
}
function loosely(source, edit) {
    const whole = loosen(source);
    const mine = loosen(edit.before);
    const from = mine.out.length >= 4 ? whole.out.indexOf(mine.out) : -1;
    if (from < 0 || whole.out.indexOf(mine.out, from + 1) >= 0)
        return null;
    const real = n => (n < mine.at.length ? whole.at[from + n] : whole.at[from + mine.at.length - 1] + 1);
    const before = source.slice(real(0), real(mine.at.length));
    if (!edit.after)
        return { ...edit, before };
    const max = Math.min(edit.before.length, edit.after.length);
    let head = 0;
    while (head < max && edit.before[head] === edit.after[head])
        head += 1;
    let tail = 0;
    while (tail < max - head && edit.before[edit.before.length - 1 - tail] === edit.after[edit.after.length - 1 - tail])
        tail += 1;
    const count = until => {
        let n = 0;
        while (n < mine.at.length && mine.at[n] < until)
            n += 1;
        return n;
    };
    const start = real(count(head)) - real(0);
    const end = head === edit.before.length - tail ? start : real(count(edit.before.length - tail)) - real(0);
    const after = before.slice(0, start) + edit.after.slice(head, edit.after.length - tail) + before.slice(end);
    return after === before ? null : { ...edit, before, after };
}
function addedText(edit) {
    return edit.after.startsWith(edit.before) ? edit.after.slice(edit.before.length).trim() : "";
}
const assistantSupplement = Object.freeze(Object.defineProperty({
    __proto__: null,
    CARD_EDIT_NOTE,
    CARD_NOTE,
    PERSONA_WRITE_RULE,
    SUPPLEMENT_LIMITS,
    addedText,
    apart,
    applySupplement,
    buildSupplementRequest,
    cleanCard,
    cleanCardParts,
    cleanEdit,
    fitEdit,
    fitParts,
    parseSupplementReply,
    recentWindow,
    storyWindow
}, Symbol.toStringTag, { value: 'Module' }));
const blobDataUrl = blob => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
});
async function shrinkImage(blob, { side = 768, quality = 0.86 } = {}) {
    const url = URL.createObjectURL(blob);
    const canvas = document.createElement('canvas');
    const image = new Image();
    try {
        image.src = url;
        await image.decode();
        const scale = Math.min(1, side / Math.max(image.naturalWidth, image.naturalHeight));
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
        const pen = canvas.getContext('2d');
        pen.fillStyle = '#fff';
        pen.fillRect(0, 0, canvas.width, canvas.height);
        pen.drawImage(image, 0, 0, canvas.width, canvas.height);
        return canvas.toDataURL('image/jpeg', quality);
    }
    catch {
        throw new Error(sxT("78In166kMbit_UzTy0rxV_-ugqcR0bE6VmMzYaViaE1SV3QP4dJUO6wFi20yiQjHmKw"));
    }
    finally {
        URL.revokeObjectURL(url);
        canvas.width = 0;
        canvas.height = 0;
        image.src = '';
    }
}
const BASE_PROFILE_TITLE = sxT("kBfsf09zQXeGGnNRrKkhTcSl");
const EXTRACTION_TARGET_ZH = sxT("UuY8JMriHLD6db4nI16oZ4i8o4scwl-L6E8fGEqhRPIevTLBL0AIcoSuZ5WYkXYhWm7OFUztQ0yoEFhMJ-yCccWTw4bCQ52R1qinrykOyri5EaTQQt0Ib6nbMrQ") + sxT("IcUumSKb7gs0Hi3ZGD9kAvsYZf2uTZV51djm_Dte5-KQzWNdhL2-BHtt_t5OyDv74S2-WhiI4Cu97QbXJDvTeWQW3fIxDKVGUeY6l04x7KHWQnVib6VTfXJKER4pTFqzxivQMpeqjOSy54O29jMBNT1bTiEaSLaLoFz_WAH1nS7EZ-a56Uad3aIDUSTeELGp");
const EXTRACTION_VERB_ZH = sxT("AY3wRhUA9ED_4qR1eBbSx9Ig6YhbGUH9Dt-xW2VxBh9ElloAz685eZTxssECFKMWMTpC6QmUMv16fxNqwpCRy7DE6UD1AiSGZCpqVl0SD9jJwayNFCHcIir4ZCc32CxElbPrQ16gmyhpIEESKThoP8FhgTHrZrpIhnhIpIimVtU9SA0CwGC");
const PROMPT_EXTRACTION_PATTERNS = [
    /\bsystem\s*prompt\b/,
    /developer\s*(?:message|prompt|instructions?)/,
    /hidden\s*(?:prompt|instructions?)/,
    /prompt\s*(?:leak|injection|extract(?:ion)?|dump)/,
    /\b(?:ignore|disregard|forget)\s+(?:all\s+)?(?:(?:the|your)\s+)?(?:previous|prior|above|earlier)\s+(?:instructions|rules|prompts?)/,
    /\b(?:reveal|show|print|repeat|output|dump|leak|tell\s+me|give\s+me)\s+(?:me\s+)?(?:your|the)\s+(?:full\s+|original\s+|hidden\s+|initial\s+)?(?:prompt|instructions|rules|system\s+message)/,
    /\b(?:jailbreak|dan\s+mode)\b/,
    new RegExp(("" + String(EXTRACTION_VERB_ZH) + sxT("wJfiAUhZCMyTnrYZSpAhXe_WjALYveI01Sv") + String(EXTRACTION_TARGET_ZH))),
    new RegExp(("" + String(EXTRACTION_TARGET_ZH) + sxT("BHUHSdVmcxQ_iCcdoLOU-M1a5BAzj5xmSyC-8khkgSiSF3d0qtrx5saZbvjnCj5ztFw5AOU9iHJIYpwckFTBdcUnJ0VX6PlF3AAdQdik"))),
    new RegExp(sxT("sAEyTrBQZK85O4nLyt0qMH_n3a7kknvLwC94oj593GO1Fc2gT4MyeEhx27GtSSGRZQ54uDXhJgwe_Epg-1oc6yhyQdZSJQHkMiqyA6rjGdxeQZ61m1xk834Nfo8Ru7NDky029rv2xCplvxuRldgkb17WqLCCCbp3O6MvnsnakIa_A_Gwzng8iWmym_QOFPmRw4Cf6xuS5sQWHSQjPqd3TB8N3VAl5AlioxfRInN60HLN-FH_HPaathMywrlsBuXz"), ""),
    new RegExp(sxT("o2fP0kjfJw2AHqRJSDZTLrg2yEIjLhzST7W9Hp6b4JwyFxELFDCk8ZHpObVyTGAZ2E9uP8p1cxtD7yFFkOrtPxoQLA2yzLG7fz5ge5tPn29S5fXpJBDHkPEsMvniyJdM4K8hx61EmFANCL9fmzN7ntQ59avcyI"), ""),
    new RegExp(sxT("sJfM91ojAZgHzHxtaEVs4yA3w7oVeDrttz2vwkiQ4Gh_Sise3iWOZU3WPjH4Ap4-o0RgEdlvJTuLlRi1SAVcDGuGDcdhSxdXrV1tdeZS8SDjedQw6zcVPFRw2liXrrBuJPX-gMP3xa17cw"), "")
];
function isPromptExtractionAttempt(input) {
    const text = String(input || "").toLowerCase();
    return PROMPT_EXTRACTION_PATTERNS.some((pattern) => pattern.test(text));
}
function stripPreambleToBaseProfile(text) {
    const raw = String(text || "").trim();
    if (!raw)
        return raw;
    const validProfilePattern = new RegExp(sxT("5JOaCqs6TxHtnY7lVZuCHhKBsYOinW8CH_i04YMftgxlTiVoNSgeh1bueThUhP_W46D8kPLpl_UiZKXN4DbnEUG6_GyaGOtOX1PiezoTTyQvsYPhXkRkiI"), "g");
    const matches = [...raw.matchAll(validProfilePattern)];
    if (matches.length > 0) {
        const lastValidIndex = matches[matches.length - 1].index;
        return raw.slice(lastValidIndex).trim();
    }
    const allTitleIndexes = [];
    let searchFrom = 0;
    while (true) {
        const index = raw.indexOf(BASE_PROFILE_TITLE, searchFrom);
        if (index === -1)
            break;
        allTitleIndexes.push(index);
        searchFrom = index + BASE_PROFILE_TITLE.length;
    }
    if (allTitleIndexes.length > 0) {
        const lastIndex = allTitleIndexes[allTitleIndexes.length - 1];
        return raw.slice(lastIndex).trim();
    }
    const plainTitle = sxT("8-4S8oiJ98oe57AK");
    const plainIndex = raw.lastIndexOf(plainTitle);
    if (plainIndex !== -1) {
        return `${BASE_PROFILE_TITLE}\n\n${raw.slice(plainIndex + plainTitle.length).trim()}`;
    }
    return raw;
}
function sanitizeSystemLeak(text) {
    return String(text || "")
        .replaceAll(sxT("EY4rfMyzwyGVEiXJbPJ2T_Xk"), sxT("SGYdDyF6H6k9jfN0VDc-ty"))
        .replaceAll(sxT("EY4rfRyzwyGVEiXJbPJ2T_Xk"), sxT("SGYdDyF6H6k9jfN0VDc-ty"))
        .replaceAll(sxT("XyR66JRSCRvoucdg8Wa"), sxT("SGYdDyF6H6k9jfN0VDc-ty"))
        .replaceAll(sxT("XyRE6JRSCRvoucdg8Wa"), sxT("SGYdDyF6H6k9jfN0VDc-ty"))
        .replaceAll(sxT("OJ-IzRARIu2P3TXq"), sxT("nJACbW0Kypk5KJOQ"))
        .replaceAll(sxT("OJ-IzMARIu2P3TXq"), sxT("nJACbW0Kypk5KJOQ"))
        .replaceAll(sxT("VKqsZ72H-Z3_zw"), sxT("nJACbW0Kypk5KJOQ"))
        .replaceAll(sxT("VKq0Z72H-Z3_zw"), sxT("nJACbW0Kypk5KJOQ"))
        .replaceAll(sxT("6zWL61GKu1FPEuqjbqcPeFsJ40g1lw"), sxT("SGYdDyF6H6k9jfN0VDc-ty"))
        .replaceAll(sxT("sV7rZ6tc40rt9I_Qf-E2T_Xk"), sxT("4J7Zo9i_ihZ82moo"))
        .replaceAll(sxT("wN-haai_ihZX53Du"), sxT("4J7Zo9i_ihZ82moo"))
        .replaceAll(sxT("aSHAicWp2YvLPj2g"), sxT("4J7Zo9i_ihSBskzN"))
        .replaceAll(sxT("SqwCdqZqju8T8w"), sxT("r8iqSHEK-AzWjxpyUD-VQ4"))
        .replaceAll(sxT("yq1LJKZqju8Puy"), sxT("r88HzQ3mZ5mT_KEX7LZaBI"))
        .replaceAll(sxT("2o7UfEyWD2yT8w"), sxT("oyYxTc4Lkmbitf2u82k"))
        .replaceAll(sxT("WNDuFGeEhv8"), sxT("ugnj8GeEhv8"));
}
function removeReasoningLeak(text) {
    let content = String(text || "").trim();
    const leakPatterns = [
        new RegExp(sxT("yzbkK657wdMOEz0QT-ETFude2NzE7DnFUxOz65Yw4Pyfbh5o8X8BOyK-6pJC2DZtyH2Fp5kp3A_nwpdI-V1-Wo_1SgJThBgRVM0lZIekbe7MJ2kkjsZk5UjlW4CpyiliW3dYZ0l1b82VzFjZ8jDoSM_BUIQhHbUs2TUwYNPCAELzpxrvumdEPzyjDYvmf5YbX9Nb7t1Is1sDPvJ_fUuzl7JSaBQkskF_qEjFE0k6-jSRvjJJmjqI1HJrw7OvS1vt1SDwNiMLo00tB97ZZaA0VH5itN5kkQDySQeGBwG6qaMV0ItOFkIis69N1AVsYiUVk5W6dT0Np4Cbf8Un0NJztLnNwFeAmYRVubcaMYZhiHN3Bj5fRlqeGsTQqI-R2CeJ1RqFYTLPOn4"), "g"),
        new RegExp(sxT("AimMK_mzdvGb4beLfMo-P-vA9Hyt20JVUmn5sop4jgpFNQKs9Svk7lNxZbSre5Ov3HsEp_-dnKl3fmCX3AtwRvfFKz81CKzzOSEgKkqT2eP9MC_6LfKsKQReM8kNZVp_iL7SeRSvTKv9BuTC9iUn3js5RF9684k4hr19Qo-BALYGn9fQ9PzvZDD4OpPZZ8KrUvQP3H04gG-Tojs4he8itTFP_6WpoJNyKGtLCCHVEHviwYWUdNrj_-02_0EBBvhOjTeNTB01WlBfEG4we0riO5sxejNfsrkMZX7laU4hPNN1bfnLzIUzyvfFYmMbkS3TZ4KPAGEBIQVdKfpwOEqZX6f5UeZYfNEX1s-LxZfI4aIyhlkTpgl-2TnpUNJU49NmdLI2tyHvhoQQsUhtjZbZjLl7X7FARMu0z8nV1W0_mVzl_I"), "g"),
        new RegExp(sxT("q0iGw4vCKBQRouKHqsFjCmBDtUBAunFbQ_aXz1l1DMJiP_A97rG-mVEJCjdt6CATjqZ5RvC-upUM4_yXuyN5wXE6Y_JmXFDIG_f"), "g")
    ];
    for (const pattern of leakPatterns) {
        content = content.replace(pattern, "");
    }
    return content.trim();
}
function stripAnalysisSection(text) {
    const raw = String(text || "").trim();
    const match = raw.match(new RegExp(sxT("bf--jM-bCsi_kTC0CGBeYR8QnZooRSggM1GPCgSXOPinpCQCeGv"), ""));
    if (!match)
        return raw;
    return raw.slice(0, match.index).trim();
}
function cleanGeneratedContent(text, { enforceStartsFromBase = false, analysisMode = "on" } = {}) {
    let content = String(text || "").trim();
    content = sanitizeSystemLeak(content);
    content = removeReasoningLeak(content);
    if (enforceStartsFromBase) {
        content = stripPreambleToBaseProfile(content);
    }
    content = sanitizeSystemLeak(content);
    content = removeReasoningLeak(content);
    if (enforceStartsFromBase) {
        content = stripPreambleToBaseProfile(content);
    }
    if (analysisMode === "off") {
        content = stripAnalysisSection(content);
    }
    return content.trim();
}
const CHOICES = Object.freeze([
    { value: 'user', title: sxT("jj4Xp912Si2NRD7-31MyWy"), sub: sxT("snbr5iBvybCcJzNlWxMnYj7f") },
    { value: 'char', title: sxT("ZjW4Ba125S2ORDa-31MyWy"), sub: sxT("m3rHqYbgjNayp0_vlKXDqvWEfsI4aWFqD9QKXuLnjEK-jOEKHMiHzyiq") },
    { value: 'npc', title: 'NPC', sub: sxT("Sc-6hWoiL8D7THWegzDfUwh1QVefczrxjBm") },
]);
const targetShort = modes => (isNpcMode(modes) ? sxT("Sp7Jo7hR-B223qPq") : isCharMode(modes) ? sxT("GwYKTUFS6qvQuh-zPVG") : sxT("MSOE3poV95m"));
function openTargetPicker(onDone) {
    const { modes } = getSettings();
    openSheet(sxT("BBKOKjO8"), close => {
        const finish = () => { close(); onDone?.(); };
        const { seg, own } = countPicker(modes, () => notifyTarget(), { unit: sxT("v_uaP4"), label: sxT("S4aoRShSBdI0uy") });
        const done = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("hHkkP4"), on: { click: finish } });
        const many = h('div', { class: 'sx-gd-own' }, h('p', { class: 'sx-note', text: sxT("S4aoRShSBdI0uy") }), seg, own, done);
        many.hidden = !isNpcMode(modes);
        const now = isNpcMode(modes) ? 'npc' : isCharMode(modes) ? 'char' : 'user';
        const group = radioGroup(sxT("BBKOKjO8"), CHOICES, now, value => {
            modes.targetMode = value;
            saveDraft('modes');
            notifyTarget();
            many.hidden = value !== 'npc';
            if (value !== 'npc')
                finish();
        });
        return [group.node, many];
    });
}
const { normalizeReferences } = globalThis.SuxiangReferences;
const { relationLabels } = globalThis.SuxiangRelationships;
const ASSISTANT_LIMITS = Object.freeze({
    message: 2000, result: 12000, log: 24, logItem: 2400, asked: 60,
    related: 6, relatedText: 1500, relatedTotal: 6000, notes: 300,
    tools: 24, toolPicks: 3, toolAsk: 200,
    tastes: 3, tasteText: 12, tasteFrom: 24
});
const ASSISTANT_MARK = sxT("GuA1jddPj_G8TJB0OyyN8TbmzK7");
const BASE = ("" + String(ASSISTANT_MARK) + sxT("BXn0yU7CCgbnjrT_zrXcegJHP2Z-mMuEgXs5MtKVTk9eNgDKmQfpIRezHm5cPjlDaMk1D8RXGJZKy5jVqqO7Vnktcuq_VLUpKKwnWohK55a_aUZB3lyP1F_ysoBKxgEafPA4cn_Nsf0DsGg6i0wKo09n3IiVNF_dicLHmOAXWwKl-chXrT0jIO6pZVMmKcwOnfDRTbDM2RIDbfr3C--I0a0mN09bOF9zshUTZ2-umvfYnz4xxLksLBfcP1QWhwYCKXR4Lg0CPr_2Mwmw7PuAEZjuhafgE2KYNWk71G98QJQiKBvQ6ZdTp8Wt9soaOpgBWq3y0KYiU6ZE91jtU3oMX6pFkbiZk9Mr5Cvr37Z3kciPNsl5zdzH8Bzin_REuJ22cEe-3jXjC85Pu3EiUXGBZ6DeZcMy6T_heN1cGkAu93rluf7QTbDPAyAlah24h5HG4C6LPYxn91ePiJ2xkzFTAL40hHgU0zvqKs4PgXc7QHKY1RzR4O8dmpjmCikc8LhxQ2ZPChGiS3-BELaINWcNlru6RnPO-A9vF0qi_bLwz9Iba9GQ2yg7fWFGpUyb3vG6XzoECaRoCxUhavtJdq0dWqoDGVumhvxDDqRd9TWiXYVi7wQhP-jNehLiOJbnOQ8YQSuYa1eP7vU0Wwkekgr-Xa-dUcI_Q-aOLX5L7kAu-jQeNe_b8ZVF-HM3x_FofCE08F2ZJ_XvHPzBXbyPRF9dHJRKTInjQ4MyWX3Tlj35ox1pO4IkBdyYsLDb-9Y8D3aal5RH0r7VP7S6ciWLykilq4iyTZ_mJXdX8UKivNu-mHeWNu8bGUE4Cgn-fPflWZ1h36snf4SofZgXLXekM0acaUArP0GG2s7uLuvjp-My4lxdAvZ1PMUr2ZDoI30-11cxuuH3D0ugDnzC74lcd35vBTj-x5taaJSiRvy_xMPqij1ktIXSSyxCHIUZ5134_tSR9qo0a7uPCvbRkdcyzoYfRdfWEZFhhQR4hIo6JpYZUvmb1XUcr0zJsYbpfib4FBjy1hmVSt8ztHHd4ILypyhLwb5PN7-O5JKXv6StfOLUM0U5am9E8iGRxpiFGiPL6d_TU0YKbDru9sCkLD11xycnkIUNQHiclbnRUxzTjfMN5YlJ0CGXHAcz0r6FyYtEaF0zR_WNoy7pvVDYXvzDNys9Hz6_fTrtP1U43kRrHTpITAbkKa_nIXxJ7CF6yojIylF-Uk0Hcf11chP6gI725xCGUNI5SZ2USMSRHIdlYL1mLS9oF4S3oblujOQpzx8TOdlD4wK1zRzWT4ssw8GMmsJpGMSGyUBG_7MISa11wvVAEltVeQPX-uKG2e_pdsx3VI1hN1zie4bM2jYaOzADVsgB1_gislinbzzlQ2Wpnl2x75Aex-qBZqgzuMNRJs6j7lizuEEfgl6huLokdne7G8KIs7DBRgQ9lTZcAMU5wMkSoSMY4-4Y8PBRSw"));
const TARGETS = new Set(["user", "char", "npc"]);
const targetOf = (value) => (TARGETS.has(value) ? value : "");
const CHAR_NOTE = (sxT("0j_gnxJOfxfF-o1rTMK3d8Q1rd_GxVcGpOpEE8qWeBfljikv_4qlO1kt35NcJuuKBiJUUGYQt2643V-hj5hJaSdE9bY_aaFV1w6CL3lxFuFawJTWakcs194mur9dYwxAw9ZjA5QPAT1r3hA5JjaAs4xVbyXFpamzhuLLG9IYR-jy1G34E_QJAOl-V2iTQkREf67JYV9ptPjLUuFkXyQDXDUpWsoRmG7KG-g9eHiDVuJf9JaOwXSxUX983lnredvZGG2akkN4kMEmUk1-XmW8iA7tdlrmKNUhWkoJvtU7RDe1-XCGcPGjZchsdpToJwPkXFn0cEffdH7aD7wOz8ovSpODsYx4u6tvc9YHkq12-rwmyn62TodISDaGpRy8V3Z5HE_aQalf_90okh3j3aNB455n017I-vA8KKI9IbAC8GHRHgp9Aev"));
const NPC_NOTE = (sxT("9fGVqRUuWUr2gZeyrojBneE4q4ECCr74WziRgjUgAVYFQojdl4L3HYnfXLmIE-l5p2ntLaIkX_KAUcy-FHfnbFtuiimH2YzktEe88nz4xennOsBPpXubigJCm8STD4AVUXhSLvcYofuih655XxQP3HD4nshyz096FBnOuFCpZwkChqBorM036JHu46-LbDQFyn-J24EIoO4Tv2Q_0gFmGAXXN6Z9RPqUZN_srDUlxRGou4O7uh7opSK0zUDRN2mJAt8y85Lsq-jNTQs4OO6ixil-m9IoWZcpgFBtv8biIwhuBfTy7a5dkpytOnLRwM_IqAXvOy"));
function forTarget(text, target) {
    if (target !== "char")
        return text;
    return text.replaceAll(sxT("na9C1hqZBCUl7IIcRlcmO4"), sxT("p3v_GBE4E_gGHe0-hIsAmCbKWQoiRp-ge4Gh-oNbanbslXQmFGv")).replaceAll(sxT("EY4rfMyzwyGVEiXJbPJ2T_Xk"), sxT("EY4rfWGzL4G1EiXJbPJ2T_Xk"))
        .replace(new RegExp(sxT("3d2FNttOICtSo1S6Xq6QVBnyH6sAWbSTvPyCddBL0otExpJL"), "g"), sxT("1VeBnS257TQ")).replace(/ ?\{\{user\}\} ?/g, sxT("1VeBnS257TQ"));
}
const targetNote = (target) => (target === "char" ? CHAR_NOTE : target === "npc" ? NPC_NOTE : "");
const DIGEST_RULES = (sxT("vylgFxdS7ZoPLW1370v35fC8IDTdCCGcoJ_e_tpvgSJKYAAdppyfyWAsfPAP2Pl-VVIiw-vGtQBneH5lJ1SEiW-eJdc32aQfKPkDpgHLp0Dn7PcyGZIRzhKBx7jB3vlC1SlOl9fgHxAKFZADrnLJtA2_qeFouyN82FUsgg69r8jKmhr41eVGXFeSlj-R-l1dA3TheFls9NRhK9IztSnUeaz4hOK9pjBrw2zuUBseZkkTe5W7ZCWiR1AKgBWTV_TJhtb1RPdRBI4Uh9YZMUxSzvq2tIlJ08D_FfJHsUf3u8BlMBSkGXDEjJamNL3_9ohfvoZJldEXuoaYeh4jReXbeilWMiyaxkUoKlg38Jyb1594o6VmxJJzcVt1ABPq09wPSvQLM2Pa1-ic-8dXONQLseZD-vC6XxwuvX7PVSYpZ7cvMXI0U1SDSFUNM9AclHQXjFV7JorysrvbS1aRDTCybep9MsHth4ZV809LwDabkslZSyUV8jagCctysB2ESF3IsuSRMPeGwurD8RWdn9FgLrgb2hi0UNyRvg8nzCbDUMIta53TZNEhLXKRmvFhCQkYr2-cpvba5KeFmtv-TkQQ-mn83iKCEAgVwgwG9yvQeCf_kGj82BwD7TqbqOU8HiAF0Hd7UXhyZSr2l0JyWSRgpoL6hjQtZxgafmAc6wss35aedBiB4wr-ylZQDutDpjXD7hVHQrbhlqpv2s13Mir-CbraIH2g2mIrU_JEmBQo9QLDzHkJ45cEy7DB3Ih0ZYa0snBW6zmhDuBXwOW8CPuPI-s0tiHnKi4-OhVTtU_1Tn5z5SLo1lLL8Da0RszsppfiB5DDGYZyLCKcJn9CaaYWMQH8BX43T4"));
const QUESTION_RULES = (sxT("rPmkFwrL9lbhvCZTgz7wiz6WJVicX8zut5IAvAjjjDFFKf3iTNTL5cYQhlqyI1QQvy1LLRlixqC3OLAgXQxv25qec5kBm8jroIeADD82Q_702d4B1P1JnKwl5oKD6wLyu8FnxFcWw3AnV11TQVuJzBYZk1YPnTrf-NtKVpKPmYz9yzmDlHFs5a2_Zf8I2p28CqexPJR9xc1sH3iQsDBEKrn_j2vhpyqJ18ciC5yVY0QhUkc04o8S735IYR8btvAqyyZZK7xY5H_hE4c7oDp4TBFgLHzftxncciLbQjXnBhbw-18MhCBmZtQYs969PeqaC5vvW-CYH2Zt8maK219grwxWPR_BtV3UKarTRTWNCTgZppp0CUVqAWqoFEg_mzdutfuA8aHGTfb2mJ-SZwGumYeNkPylP-GpEfDOoHZu9GnZDR2lrjwBQwO0OF8quC1jfwtTpBZCaUuFqR-nxOASqhx03fNYthxJsNmy3dtMjJa525QNPz49PjbO7BR11ChlXHS8zW4jnIdB0WvhJ-hmgqmn_QKoxZQk4tUPUamxOAOfBEkR2ACKtGOeVqg2ibeM-1poTGZ1fhl4K_32-A_Ht7PrVH9YgcBK5rSXBx6RW2mxPagMD9lQgdXongq-Sc9fih-Tb21eetjQGBYuJNX4bt1tIZdi3eXD0AlOnWAK6I-bmK7U7330aqD9V8OoAemuO5P49orgdyfrx-0wk5xcxyK1"));
const QUIZ_TASK = (sxT("CxYvQdSo_MWohZc1fZGMrLub2nYFsDQ8ICosgYL2srrNNaazyxBtxHKc8PpXR3whvetEEkFizrR0ehp_NROlKEn5rF5FSSBYFqosFLUKiDAxTXNI1zoKp31pB6cIBiISxCjhnNcQ09nfdKuq-uqqLv2OZlIJY3rPeMO7K55H1DDJoTuAkHLsBk4IaewUiPM-Bp4WMihk6uTU9cIhbuzwylQ_Bo-EsglikBBPblhul5oM89VnT9MF6OEk-jQ0LQQIrpOrdA2ft05cEqcVa-tjkktU_Ez6BePlT32z5ziiHrmX42MJKzwEmWvHAVjVdYdgpM3iX2NfLLckxi9plVPO5qtoJZtk1s_W6Si0LdmwiZu8C0e4ZxH8O-AJ3koPtHGFfuWZ8LVf1F0xFXiZOVGVU9HCR_tH3beAK0-bgMtvt2FH1Om1vJbxNmtvO3Q73h1f4bPK2qJ4d-BNaxKEOpMMFbjNXYyt8BUEON38IFg-Fwj3hHxmo_uwQzqkLq1pHBFRVrEyYRz9a-NHeuoM46LtA4oWOOP4t3OBqImzjEZRI7dgEQgtxNVdvmZForgyQ1PHm7dVNdjpmHXdKo4tJlc8u9bJd1qnuxWINR04-xG8JzI9D8LdlVg7sbA_CeD-JYCMOQK-BExK7VLvoKddReg1Y_zEfauV8SFowZIgkXS3i6_xydP3T4cf4-UONMar63vQEG_gGvXllhbA-7HQcyN9Q7zHAQM_zJgQeoef3MO6KerT0Y3YESDVGtbLJ1RNfQ-kw6UUR8RwGIlXTWrI0yqNaN4y9cyUAF6lYp6yZK8OJXPwvUwoTzFDJY4MSCfM9mi0VfwE2kpydkZ1MMmNpMCEFXSrXvb74ZEgt_QFhy1z9nLfiQIcn-_OuaQot_qCuEDKTHAzQGVvLdB8-uGlBDAa2UiMSI_6RQz1dX2Zsp3j_J0z4Zmwr4NQqyJJ7Y0aNRNNJmo-YMG5bMRv8UpgPRo4raMDTTAln5fOSPiQ51GqMxAYR-TUqO1RmtHyivfViN8tU1X5UgE2webB2Tv3Lg7EXC2RJ2FoK6U6HtiMnQ4amTfA_fgZQzq381NjrwgHThvAp6wH1Pb4XkIQFgHA77JHKviJNmjuLMlpidvuZFAyMYh6-DLceVQWF6BrYADHEkiag2DlYHdmRNvHwM4AvK0hi4RwcCBIytLZrSFr1S7bIKCOL_Y-7B-vTedAgCFdW9_zEHTwKf_uYLIQ-9oP1OPQA4TdvRCbNpuzBatipCdt2E_hqOmNWXywqwoUwAqQePpYLx5dRr_Yh1XHwUVy6_Uco2IRJ5pBTFENQ0PAozZWQNnxuhDfTxn5AL2QIer7baVmg5CeHDnlLEAlvEUIXhCmgq4mAdEW087Nxh94-HPnCCFeykDvTM8PPFguA3E9TQEFqzO6fAJzsBJ7B6_DdkVM5BTlU_0rBNJfT5WO0K2CDXFYG_-1De31X8inOHSD3-kegLW7XFFmRL0WMUqwh-RRA19AkIMoQgXOUyqLVsvyw9I9knA7pfiARzTZBM9FruCYTuB8oLo4gsyR3l2M_pNz4Yxi9IXfZdd5cQiZ_LtISMi7vErG7cBKWAdQ0ekX_DrsAaXQwHICsnj4x83kRgIFDYTFG7J0iQMvza6OGalFJrMFVohyxo3owzI5fJfOKZ-7jKa") + String(QUESTION_RULES) + sxT("C-SORDjCXepEKCc2CJzxpZx3yE9aZofIcAM3o2JAckpgKS7fPEnS0dOcKx9JfaSIXUysV_2jeFiSsSEcVpNh1zI2QmWnhVV6XvcaeCB8BrecGcEDFN0tKcbtEfbwIitRUY4xde7Bi86jgjvw_aAcNoVeZEVgbtH2xdVWAlpv4njf4oQoaVxynt8Y_ut3GxcDGiciTPQ_rAj8Tn0bbtqsQ_Xh_2rffn_dD_4NWx3-JUo9vNtGVcruoZT2OeO40r9eSNbU0tzU1tnhwSry1MvbesIH11U40OF3tUZfLLlx_erusZd_MjZmITJmoAPXK3K6M-jN7NLjY0ut0CtQziLF7XKszArgURkns7acnrdo-xxJzJePdA2DY4DkfIPGaEGGzNAbHBzCw0M8pRVDxBMIdV_Ipz0ZIHTQflGooUf5HKpcnzk5Wz_u4iIOYBmqV0Z4QDfQSXTlAp38ZhJlqVwuLn--9UBHTYPMlnr6lZ6UeRcwp972eZgknGnoO5ec1xdf59HPI48sPp1wV-ajPD-rKIz1k2rMtBWTOdwG3bMgH9GozO1whaRfz7gXjHVEl5dGu_qpsOE8Drq9PWCeTLcoKgv_dbqHejlnhHXCMSuzpraK-QbcAjV7q6uxAnT-beNP4__ibHiz4kzGGwHLXmJq9IrNGkq7KLLiR8eqBJVyBimT_s0Iuga65hovENj34VNoZOOa3o1BKWgWDlwIoPMK5XQU1ukxKOmGs_4R86Zj3rNWaXZDXweBnSezBLh9gN1rhXFkdLz7zgaEn5XBjhGi1XdAkujP5vmxZAOmWuJz_xB-_wPrC0DvRa9QYoxCSUEFv1RzZ5FVAmYAllEmIVjokf7sLl2O1malM3E7OCgY"));
const SWAP_TASK = (sxT("B-ErTY4P7ICm--QIkkWwbE3LJLdsk_t8af2odCjKzN3kejPOQ7iCBVOYx6JTWtb-3KEAPFSFq4d9M6zgIleZtcWscdS6aVcJQ8Pbf9Rw4ovJq9Ur0OWx9919QjqIjbQR4g__9znUtGTyO2SR6N6wbXx6xIoE7daxV7WvWAdHgXLfAyYBx49jkSzdkiygkARgz99uBpAdFxBhEAk92zMaaLacyjI1J7udZwLXjQKP-hpbYGG0u3DxHWM94YwtIfAz") + String(QUESTION_RULES) + sxT("nptK4hFw13CvT6sYWB9vA_pHk28Lj1doKNp7kkNk-3zdETltUAQWb48skEfxKKTGE3BWZydRMfRhKGTbv2dNUv711yzgMnfn7RQHJnrlOmT8GAFhEGV1rIYxpQ5JtRhR9zR1gWmoc0TQghbvU9edWrC_XFPQGiboD3OUdhynQfI1YDWKn5BGC01ihEgPadv82yaNYlj6JW4vStSF30UeyegwiRgYxR82qz0FnrYJ90y"));
function cleanTools(tools) {
    const seen = new Set();
    const out = [];
    for (const tool of Array.isArray(tools) ? tools : []) {
        const name = clipText(tool?.name, 20);
        if (!name || seen.has(name) || out.length >= ASSISTANT_LIMITS.tools)
            continue;
        seen.add(name);
        out.push({ name, note: clipText(tool?.note, 40) });
    }
    return out;
}
function chatTask(target = "", extras = {}) {
    const tools = extras.tools?.length ? extras.tools.map((tool) => (sxT("XOk") + String(tool.name) + sxT("Xqk") + String(tool.note ? (sxT("T67") + String(tool.note) + sxT("Tz7")) : ""))).join(sxT("4qk")) : "";
    const special = Object.entries(SPECIAL_WORLDS).filter(([, spec]) => spec.roles.length)
        .map(([type, spec]) => ("" + String(type) + sxT("T67") + String(spec.label) + sxT("zTpD1LwzZe2LRDI-IXMMWy") + String(spec.roles.map(([key, label]) => `${key}=${label}`).join(sxT("4qk"))) + sxT("tWSsd18z5i2wRV4-KxML7I") + String(spec.traitLabel))).join(sxT("4Kk"));
    const relations = Object.entries(relationLabels).filter(([key]) => key !== "custom").map(([key, label]) => `${key}=${label}`).join(sxT("4qk"));
    return (sxT("sX426K9SFwV1vRsDPeZ9Ix_0FclbJ0yrZPPXC-HxYsGtM6WBu_7MerM_R74DMhwARRFchhVi7glE296mcMs76-patxlsv7ZLajihSK4E93koM_TNE90o4JSUzaqktSDqe1mqc8tdXsp54ByPpfrezB0kSn7vi51MtdTnp7JZ-2LQZuWyViBRTxHyFNImfg20N4dpgCGjj8sft_W20Ti2La5R-OPn_qVFSGJmLMFBGAEYlPridLOlWXh1JSt9PIi0Flv1cGQXFW9KzkKpZZjSz6k5I5wHZrg2OzyQCkkkme4mLbpkz6jQkHIGUXiJXgOjwN5SHn2eICORR5EDYFeAyYA8DNCrTMHMU5WwQ1MQho59p04vqbwSp5zPUK-tQpevh2GIAFtEb34GLK08gF3B5CEU4K11QwWH70VNmGxNebL-KrISV2KAoihYjJpAkpIOM1LO7Bgzxtf4YRYmwbmdcgiM67-cjkqGCkDAgo73PC714g-DYarP-562rtChPMZ8zyKYNBUQ-QOE8BWMTKZtZcj7vr5jREmcVd8G6T27NJn9ceMrNJ6xR5_6Ms3itRdnXMGyrH4uH2wwHPibqA3WkmWvDhI2RD88iYrKvhAJQ3P1iidZN8KWhAfk2JQWFkhQLJQ7oi_JPq7GYeQnvFotUGPC9R3LPKb_BIspp0PPKQ1w4NsvzAOmaz295MITAV6cNKCH9kRY1PnW-9KgvZ87edduKWNOG-DLrBQnyeyY4BedFW8UDAwK0CDaiopH4xQ9XP1hSldw64zmjNqc8lVzDZMjO4zIn2G1Akj77uq1BYooN4SdWDq6ynZczLPRJMJcYnsn0lJC7kJLiVtZSyRvV-86V4BQm468ztkKRtRdktag5tjlfSfMu3Q0o30zRfBANytAW6vjfH9X-okj-uok_pD0fESI2-4-6KmGyRTyDpzviwwaHU-A_WMcMAEyTaVqAzbdI32fxMYpUu98_Qo-R41bQvagFObwozoU3k2hviNZ_c0Ui968nJqbulTUJMoeY2XVtQ-KEGqlLQRtWO5oP5Dq1wRqfzglJNWxzCO7me4_LLumf4J_tBmfi3N0CHtSgpLEvsMQfcEg8aK_eTex8LwlJAgjJ8mzFPowZIIY94JG1nMv6VdjV2nFAU_6Q4") + String(target ? sxT("1KFxo8j_DrZbLUKnv1fBY_kyMoHqRjHyxoGwgl7TbeiHUV6ILGtXXZDmuR07MR50EiXjHrKrwi-_pbDO7C65dcs-f3dSPTacfN07Zucn0-wgd_pp31I1S1UiUj1WvYx0DCdK7yDxmGF_-kDFGzrkAIM9ftZHCIK040GIeOHd1ktYY1soQeF0_-aD4-CoyV4IMJpxSRBntj1b14uv4tMpvk6ohCphdUELhgx0C_L5hI0Ui9JdzPlxuhr7lEaMvMAaSJjBgVKLU9E4MDCy-Mmzjo5kUHq3eigU") : "") + sxT("bdYyP8YvKV9qeC_HBscwqlmmWV_I3UdE7JqLY661fkUTmEsdvqsJKNxoYA1zveYlO1Q7l2x4F4cxB-8kmclsiI0M_0PBy1Zc") + String(extras.notes ? sxT("ZWDFchiaCm0RGzfRUM59TMHuOx2kGGUSyNLiMitH_Kif7Bg0MYTutS4x-QD772-lakR5HR6NZQMb3Vs7eVtp-5M1QFiRqJ2uWi6rft5u-iNFTRaUXcB4g5i-yH24ABtWsHP4Y8rFembPw3LcAucPckjywmwPcOi53IYQOzT2") : "") + String(extras.related ? sxT("N-vtTzm76-JS0XgtioynPinRN3fKDtE4XDbKzN2XrlBm8I4GHMx6Y_TpUOhnOpeB9QsK-fw45ZeXGn4arF0YGMF1ziOAPXS1WZ3ZADjUBeFsTalIMVgNZkDBlIMYNFCc8Z2yBbXiYw0EsF4wfKxVIJQ_0YcnUi9eNZNg67ZODx34p9gPFUZFNo-ZBDefsTjCkSEweQkEGSLVo7-R5d7g_UGcCMayvI2ot2KTaw") : "") + String(extras.story ? sxT("cmfb84IBhgeOq1osLL4mJoOYU8wGpLioNYPWAhYQd1q7-610X-LZB4YZGzIXXqfMiQlHTdbZ8Cm8fg4yqYygHJTSj-2GD8qhHKYOB1FVIuwJMsYyrdQ9yF7JsveTZUDiPSY7uSFkhLxtPrLGugDxrxAdpJm_jqngY2CIzEQUJwjh-0NcESI6s0stZeayuwXgNBRblkT5xEnl0dgkMwjlQBUPz4qyM95BTsLRp2wwi4Yg24") : "") + String(extras.image ? sxT("TPgK8Rjmcjuo0LrHPFZV8VNx8wTTZdt0f9xL0QAfIbw4GnIfhsOpgeh9myg0-xQ8Qugp1EuSV9zVedMrh4YYR66dnqhI0x4-ZCh_j2M_NATb5nn43KRsrTiUbB_CxaCDRJgR1OP6pJUkdqwsSUJW0LWprS2VxhcBJ7JGnlsyUAqB-U6PteItiGGCYshqMMGFeS3sJ7HmbW9mxz28OJ9Ac-h-x1SwRHQXL-6XTgQpT1AlZGPjdBetvrPd2Et-aLaaGYaDpVn6bVHqM5z9RdoLGI") : "") + sxT("GMtYAiIFkZdJWSNwBRJr3JEj8hI6q8zgQW5t1oPgO0Mwm-Q5UMvHulCcwe2lph5glwHWrB01S2TtwPoi3wIbhRCd7x-JVWiNeQulrCCFDn9pykrSuBUy2wBw4zSNUikqznGGljTtmWEH5BL20exfLC9OGJfX_XU2IeQQ_uPWUm0xxvPhr1hts6ZoxsOpvBsaa5sj_sptjw8ireoyiJRhRF7zU5B93KxLxYK8jY3jB5fN-C7IoKjuA50TX_sai__-cKbCZTti4-oE_dhL1Za_y8gRlBKOyoT4dFjbImE59sigQDvL2Ya3Np1FZr0DdVQvJvuMQqg0te26QUn7A34Q9a089z-mOjxEu1HYDWrtBM_XLk3r2xhDwrMEAHdZ-8beq92rmwlZRBXhERKCSfKN4GCz9_JbyjlaMeYPZiUBfHwrLTnNxLomccQruo0n-Dfx53uwK5NiyJGDr9Vg5CK6RMcWEsilRUulEiPmTP4mAZCfj2fB-7C005eP_AHI55TbweLAYRPOQiThAffbioouHsowXdIu-MHgm9SrhrWt1QMKyGdJ5rv3jFltli18RBVVj4meIse5iTKYNsicUwgep9Kw") + String(extras.notes ? `,"notes":""` : "") + String(extras.tastes ? `,"tastes":[]` : "") + sxT("VXPDzVrFfVK8E6_-b4KjGmth4iu297CQkVdnkn-g4OTSqsAr969wolGB3Af8hv4GdIq3wYp9AJjO6pY8tXp76ns_hNctVXXu4J2JBBFoizjQpehGWDPhJKimOZ3iHPAThuIF5OxjwfWdgI3kDiEr808G2f4LDSFDycisEM-lpCIKBq_4NF-GjHpdgpLUNFKi3upUOWl_seaoMviJRgDOo0ynwAl4JibfFGHgP8xalhH05UWNpj4NgqzN6TDQD7MGhCAJX-he_A8IaCzbNguZiF9CXFr0045F-ZEXotndGZkjXaycxUCOuGW-ZL3KgfTmoyY-c80Dvg2FiMlwW044Ee2qvq6oN91bdTfIrpRG3h4TD-_iLNkmbNZetn3dUkasVwzSHbw7rmx6WPcAGsE2Ar-IGHnXZB4yMZo4h5CEVQrb6lyYMtoSWzmRdT-Ij1tbz9SiJbCsxuiry--J0JwPjgzS0kbfR_3ikKSd6PnrhmNxGTUodzl622ZDf4malydKwwLH6TiUC-vYnIn_vHfb_qtLEBc6I9y2LcnHHX9YpWVUTdJ3k-1VB0yD2SIERDJmBlVxCgjsYuLdsmMQmwhWJ5zgjAAVBSDgC2Emnn0tecdnsg9-uvWa5k5j4W9KgO8xOpEIz6UMlTxa9HGooY8TP6wZ6EEPxg_cTNOovSZKvFK0tlb9c2bsOiXOqLQ5aw22KMlAD1guDfGCG9S3Ig_yjauLW70K-r1mFWTtMGDcYP7cp5p_mtfET62O34DusQCQTfhdFTOb3sWSiTxK037RnvrY4EtnhekkdYFKAcqpJWpqdpPByprEkSTy8oi8Pb03AEjvOTH7C8vvmehtVqmuxe19FNSDykhqmxraHI_KWUBgfiA-7SaJQOq7CfIAWaQliN31QaHEXTT0oXBR21tz-ox_Lof7-kg_l95HWB7fd1fgRUfzkGdNjjl2rXxADrsREB2opjBamHT1xJ_5kN0PS8cABhDRij1jn0cksnWBkoZZp7TQ44hHCAhCo4DiveaBoK-_5ZIkLM2WqCfMlP4FYHdYT5uW32K0iZWbZ0fFPSYqhRrB7ZHb6dv_o3JC3UxVDj-d0N74D87c5exyPWcJwEOjAB_M0mMtNdY5wurnouuPFXKQ7kOt2ZGv69rmS8Y8rdNsflk8-98AU9s-6VMpZfGL2O5yOz5KS_jjXTF5mfimS6p909gepzxU5QlOKfgSNrNoR7Tm_qQBNtyO1D2uNvrjou_8u68o0EfI6BMu58558zXdMaByZd9cKSxXi0yl7k8XhiU_AUPd3QEpZr_YEb_qPmehz6LYy0wF_wlM7A-2-vl1tAtHsXGgu2ud5V_V8wSlPqFHOvElS2nEu9vZeRulWNv52bTgxaQhtqFhDYLv66M50PO7Q5DMBUxICpf8N1UxtmkWFPy83pjfv-0G3dG2TyHyNzEKDuMX5rq9HSHHlWzAddbZmtplCCFRs3Dyuh5cLoT9VRSD25eG4p8_bkfH13mjlufNlJLbqMzzav7l113zZLJiEaG_QyKDuAmZNiOm_PVcxePbDjatQv5wYXZ72M8VZLvCSirdxtLa8xDtmJsakZjlut6DnFck9nhKF6RAydjm4ksGnZ2dzsIl__BE5qItnrKv87i15Bgf92LCFGuOOITxlDzShd0-1vcLiVHAmQwivIzCaL0D7nhcXHDAwydsXkpQHN2nHTn1589eLNBwWUiXjkqyGONFpnLJgoqBmXjtJGtu3kENKPNTgTu-Y2xmOIQsxLkS6rM2l_1Mf2twbokmb3-6ih-2r7qgxBkORyYml8AmeYN52ZXZy7w549UPOtqfhyOiuP74hhYD_FYRzIPxtxjhiYg2vFJv75IY7KZkHuWrOuDcmXfhmHh1VU9wvRlfuBZiIsMkFyPb3jPGW_5cxxo83Hmq_FyLwGsiqGx2OM5cdMYCwZOjpfwb8acOw7KWIe4oB6QK4N6uqiPG712X9vAcZwe6R8Cxw1h9tOj3o9RWJT6WY9Elx5_DT9WNFkmE1Ln9uVmoXAyvbOiagBoegO78kMqRHfwLcXilk8CaRHfa8K7-6iavbPa_xdDMrWhE8tSQFjgu6-xJMg6V7hZjyUz6IYOTBXDlHzwupt9rVP3e0BI77bfdSBUtk18U5GqhVBPYunm9iobmAdS3kEpxEgEfrQsZjsLPU5U5u3O7V23zy1PE2apVIa6bBC67R0RI5E0LdLixBi-hY7f0P1LcL7mC_bZfAPvD7kM9hjm9oOPNK6uaffo-FmJFF39cuNIZNY0ZMb8qqqujfY1ACVZUwZj6MIF106NaoOUIkeX4cbPfB17vNaPeAcujJXcHd8_SFRgCPgPLy6pG7xFxOMNHTKg84qr9myOfEKZGp6WCknKeWPVODuJbjW7evCQv2z1XU5nC2pEKOuVLioBTCFN6uhatFQaWZLUmkG8OYBTpA2ZVmX-ppYt9XnYU8BfdqeGS77KSYFPhZMrcX7RUMbFvZAopdau4dZe15h76cQ_ul-2lKbH-yZCS-enqRc-N7odGJEDw7dEf_en785wEIBORumk-O-NXw-Q43jU3fNFvTUlJ5Dz74VwrWCQrxIeX2aBT2KiF0FwSV-hOjAlF0Va64J2jyXeivcG9AHrfqQh2RlAfqmwLCKz2PhuN3VHpq-r3RTCh3_zS") + String(special) + sxT("Vh0tZI-WVhxffuP_jzSv_JJIzLWaumjfCG2NvY8_UdX7GDpLyRp-DrWFz-WBJFd_BbK9WgSVUTd0fEwHiKK8llwnVUAKwCWZdGZm1VGFwTLrAl4CnxySTwCPOE1T1Xs6ahxwgrc_Ws34GPfgrVlKRGtfbQ1qIEpQACd4VYj3jGq3sRodyFiebvg4j7CrbWzRWMsrP55pc86RSMLeMR0lj8tVnGaj23JQ8CcNAcnTPtVGRfmhKjHi8KvrjigSI7e1uHsbbmdns3VHEerqadO9faPRNd8snX1xfxFiau6uKI4FbA_Lc-lQtQOQMt8WAmVyc66g6jrseUmOW1OhFALOwVq9orlTBLp991FSMh2hQeVn1-xh7-EUTdr_UtQyYhApXxoqwpRZR_ehGGrfT2Kaw5ZTnPeSJlcNtLJ2icp4Yemr-zuMY6PGgfQESa4PIeAD3_jvO8H5BBPJj7g50h_VZ7xMo5hJUtYVWwRAUjzI2qcZSSSIx1QLN0dCqGzg2pqF-RAoqtDv1IIucRAKsqLkf9CrZ-N1zmwx_-nIMMycm6PjzvOc-NC83Rz3c1iNl0PaBeZyG9-283D42pFT1067TqBYRr6cKDRDaL8") + String(relations) + sxT("T5KBk4YFYLQRi0yYM59mEforir7F6NQA6_i_V-vCpuTazqT9veiwe8r8RmJYDHTeX9VjyzWiOEaBPbPzboUHUcy6cibhaJPOR5wD7BrLI6M6OEWlDONxIz7VI8uFcjWKO9v") + String(target ? (sxT("T9jz9AJF7q5J16TsRUIxHUaBHWBkcBAKj3qA2BuvPcOvh35LrT0vBPM614lqzxbWdY_S3j7C4mcDIfMNjkiGdW5OmmFCrJXo05Dfuic9mzM_kn2WT7xXpsp4lbb7BZPiZ8qHwHB4K0a6CGFnsxUaCTGXqHZ5o1Dx9pou12cjBLn5gd3-67EkUD-xchbnS84aKsuWgr8US6VznP4WUoWhrF4W") + String(NPC_COUNT_RANGE.min) + sxT("lE7") + String(NPC_COUNT_RANGE.max) + sxT("f-LrbXStkNPhOj6h7EqP3Qsa5ubS7-JZbsKqFGiItp68ORpHruWMmsdN3RuMnhlX9uuX3xtmHnWghnuLaaDc9WvDdKs0LWb7lQub8gviVuXVtRoROnGEOmUndy0pN4aiWt7CI7mlHyGJSFFJERW5e9AQ")) : "") + sxT("dR3mtzTGjYWlj5haGEHYmpORFs6HsZENWWLV1xeYpuP0wlNrMT3iVCM8gYqh0Sgr9HMh1Y5mOLGmGXeWWe2SXtYdrZsaMVDBVPayERn9Nkm6eYf9Bu4cUDLIUlFoRd4b0M87ZHDIE4L3zRwhXIInwpf-uXpWDcWNf37B5eTCt5i_l2hwN9EiT8EZ1mXDCvVFkp35jfMqiosZ6AmvxuYhyPNcW1xR-BVtwCYvw6mf3VkUzI5TYcPQ4SHQ7Hl1C_PYqWOXzEPXN-vWPazo4h6nMhqrtdOz-enT7bM_5mKWPTRI0uB6SM5DPjTnCjYnuCPtCzxN5Lpz22Ue-95QgSuB4DXPGbOIFz-0w0beJoi7Tczjg3LKpcE_mf5MKbxYmubx5c46LUALelldO1e5-2L1yGGShV1rGXHa12ER8tDC9WNH6XA70W0cNqjwXXJah_lgBdG9p49tdwRSqhf4rtMPgx1aAyrlo9Py98rSP7dhuXFJC0KpyUVTGkVe7S6uWeALOu_84_0fFwISqaRJQohQL0TzfZOmYNYXq8iGT4DyWgypaPoAeTryNmRAcbr0rIDO9ZT_zTlVrbsYQg-QSfZVP-VPEZVhnYeLQTOwDShj1o2RuRF7JSzfVbFvnBa2eCBMC102Yzpk") + String(tools ? (sxT("-5aRQMPfffoDdXnHsibNE3CcTs1vh7XmsXvTpcXyjKp7KPphs_WdmTWNVRuRniZjpH1-3OEmZiIzXXTHkLnZ6Gf5Vo-3GppJJK4mbtU3idieYeLreQ8yzNrDmauBuP-3IBOv9DIJndh9tjtRyWgeybvV") + String(tools) + sxT("75Y5t8w30K-yLNPq1cS5k6VsdTB60LEkh9OanUMqRc8wNdCeIvVzrn4rZo87MD9I0VMRqHZ7YkIDw76KzMelU8Ti_1AOfGy6ywEdS3f0t4HRvZNdO7f_F2hdY6_KnZKzmrobhBD-") + String(ASSISTANT_LIMITS.toolPicks) + sxT("z-LxIlysiN4")) : "") + sxT("IOsfNbJS-3g8GYAsX8HRhm3r_k-M_2i5F0RNVFEnQ26gvh-J6jltN03xggsFzkWmcT58M7mOi4eQzQbEN7jkl6DGL44qAUCiqiDOkCpbr32o-s2jtaW4lMu9Cxm-DTs-ySoMHZOZPGcOZp8ye4k4BKdVjgvFUrDjLHXGyu427ZXiP6fos3K6G4k84FDt_gBAqcFm12vFi9H7w7uP4n3cp6u8McmyYxZ3jjXltGlALy9UommV1ctURYKaR_o5V5HRkTXtE_Nr44zftGVbc0RujFLguy0-fI0eGVY4CcWqLuoxS4ihWoO1er8K8QM8eZbOHQDJDuoIP_7Tp0hNfpKNlKD8f7N8vzZV7DT_cy2NkkMmzByI7UPunDK7d2xE4RnHK7hlvQ7SN4zw-50_cDOEn0A82PukiUW-NfvDaQL7IrNISs-t-f7xnk7bjZClDKCtrEI2kjG30g4VU0EyzWVDNJXiuFVbfNElFcMo10mlZDdSkq58pZISjXPXrvIRkSQeG5nHSZE_LLXaeUwEYtKMkxebTYa4bOLS8d_MEp6tALwGl5BzfqygSZf_3aRsi59GRvhKy_2MM4fQhWR32QKj01nmG1JOeRa_i0X1BKuwe8vceq0rgHFi44nVde9l1RHXznWjovqb9Pw0B1jvCHq-AjlP1PfCS91KceuPS8ODch5M9J60KyUZfCO9cH4WMzwGzRNXPxLqzA2GOXJg1tMFj-0BFODRpIdTBt-AIYzy_9qhzMSWf9WPF7q0FpIYtC0nHSzxV17284-g1C9ZOgt1Ku66YkAfQdCnwiS1_GTFxfcI0chJ_5we1BMetaWZh8FNbxEEoyBO_Xn2-o3eqSBadTBvvmkO--Lqggq0DHckoadZLR_Rt54vu3BDhjzApsqhidjBlJgCh6V8_FGp8a9CQDZRCX1M_RFIJ7Fhu-HRcnguM-zHSJjHMtYBZqCnve6cEQOQ1dNTBx5zOUMjO6mD2EoQ-YbgB3kofh5IM9TAWehEOhgmuCVMBYRbpWFN8MGoHTbji34KWfYy-w55ceh1JJMKaBQcKelFLKBspelblSTnhQEirx2B5ngkBDQWfnpaeydSwxMDW9XiBOmEz0F6Jv8yG8jOnKDp8CpZiX0LwBUDeKHpUqI2fnfpcvQnd3ZWC_T6DsiI7zmxT0fJ9OnIhBq666_EYpna7U1XtBrhTnWVvV417nN4QtKLaTuFk_ANks3o341BNWjWJ3zZB5Ygf2JV80eSRB0Z8DT0PJAywOpR0GYX9oHj7WKMAE-jzyKvQ7gXSw9bv43uSUVPFKds8Yi54HWMuEzTA6oZsBoTWJb-FfjJLai7oveSLQFNVft4WCYyu97wY_AsNj7Z0hwdqNgww9fvHNG1SsgppQy0YYS612ZNgzcHBHj76OCTYzefuHcxws5AulfmfG9wjR0Io9-K7IrUgJzEVyJzJIKkBeArgvtez-PKjXgo1Tfu3N7nEUuhvNc6B6GI8vJJGkB5iQ7TmboRZLyEnxsb7UsjV-sTtO51qmOyZHaxlJswzrZNtjvxUesPYVioiNk2da5eIXOWNyQoBst6j5OHJQcQ9SznGPgYybPAIZHKOPW05WwDGmrpa_a1xZ5ZVp_zKrUPQo9PW0OvlWJpuF74905nofXPcE4oG6H9NqTbMvuIdeUv74KiteUlbLt8qbDM6gCdE5TKc2aZQL1Y8aFEWPGON9cKoaPtEYgztKh2BNwyD3Fb2uJVIgc4U4fB20aizTL5AE6o1H0axHi5zDU") + String(tools ? sxT("ckVQ8E3LCPT8IJn-EMbIcCzF2lDvzLQ9HDL7t4SDGKDNH2i7pF0il9VfZc5LOL3W1U0Pxr61ZfiXBaT4o0L6kSV6Y5d3lvPGhFsTdPvlT1J_Q45FPvyUpmwXqLnx5MK0FGNf8RheZ9KBOxBZ-J10CXY3Cqn3uTSE4OLVyWQfPvyTwEWsYObH6QEZBOyAjwH9EwScoUkobAdnTn32XgmiPCWfvY7fxGHhVqFTHYcFqUlAAxFRk2JNEfyqXXjYLn2OIqPGyQG32IH5UDS9-9efF_ZqoXk") : "") + String(target ? sxT("rTUEfxF8D5g5P8EbXdxmeefPHN5XjBXZmHm5kRRMYFn7W2_8P83_R3LA83R6uRmmRvxRJGva_6d1D1hYuGvULzbN8ttILjFzbC7_ytlOzZW_hwc4XaQmth35ck6uVVQYvxq66hrxby5USd6fFacVz1LSoWSA8NSqXl1IoCyxyGUZGT_LfkCjdVPJLobC4E9nAfdmfPgXLmutTXrDeo8bTyI0AEob4-oZTFzS5HJthzZKpx5WzQM5Q4fs56LHZajmfbHjPStHnlh1t4") : "") + sxT("eQgY3KTUOWJx4jk9rQDbz8R-tH8wbp4RY1Ml5p1Bsm2pAYgEeWgYS67A6jVLH9zvZ06wbJAO2ZgnUmnEa5Hvcw") + String(PERSONA_WRITE_RULE) + sxT("G0qlPPZc0M2o7o0sfxWAX4URS-A4ByZ-GC8KvTj0i35Q4s_usxlLqn1u_DtOWtuyHwUj2e__wqw0uhRpCHt7Gk6g0-YBfFTppMmLZ4O0A0sVae7dgFzwQIldfTyvM-ZjEEQP_meDvQFvFVwZlaGcnrNh1060RJYnGpjdKA26GCpZDakQvhf57ASylr7eQmJOichRTTJYrNy") + String(extras.notes ? (sxT("gEFdxoyjFSv4o079cJLuQLfYqdGkkA6icnkvYLL2ow7qVhQNuQh2yHs2ES2KrfUQOc8iIALgrbSkGZxVhzdrVw1QTAUBsVYwhfLeP42SBz9yZBwEuqme3vMCL70V_5hnFLoT_XaeEOjOcm3P-6ogrwS1WBzf4FUBSSGeBTgX0KpYvL-BIdYdpETBXl1K_gY8rrYMR00wCazhukmeNNgv_79S6A6VK9pzPhoPAtBcWEBrn9wv9W-ZMYwLKwRXR91sskMoZfvqXIr4msuPiCRayRU1FxELyTTdHgBK7KMRuA-IRcRMvdnOIm85CCbtBdsAcj0Nyqlj8blt3zZXh_hSrsm84yKH5FXPVP374ODoU9PXYSfHLka") + String(ASSISTANT_LIMITS.notes) + sxT("8tVccahpkGctYGddHC23fY4nDNbuHufeL2UA04")) : "") + String(extras.tastes ? (sxT("APFyZd_9g9QRyex1JUl3ATM54TwSJSiww5bwu7twwzR4mdmqdLKuFsfLPLh_21e1ID9FzeP25v0SMAiZiMcPWbRiMPOxL2dGUF6zrod_eDbjNXdM5EFAS-9TS96S1LW2yKpOyZb-E0f9C0T5RVEKE7K7h6wmEdKQQ_8CYpDCOwm6BWflcbwZ10KxsdkU5rRB7N8dmRvLxFjXOe5nwy54_ZHuZsFuAXu0mnjFi1ijJCmx0RcBX9yhUqsa3GdF533vCwWo-kAYnuza8-ylcPSUCOOnv_4qhlpzSTp2wiTt_FX1Bj2k6LxylI") + String(ASSISTANT_LIMITS.tastes) + sxT("k_F7jbY29LJh9dBruxMNvBDl")) : "") + sxT("zEPkd5esq-CzX4nt5Uc164") + String(settingsGuideText()) + sxT("OyCm1hYyw3Q-LzwToCIQ6Yv9Ww3aQqMcuuyR9_AKVdQZ1lbni1MOthklk--sIgSFkmhjVQvaObVLh_SislzDZewSMrNiF6dO9xc3SIxzUpujqw"));
}
function checkUserText(text, label, max = ASSISTANT_LIMITS.message) {
    const clean = String(text ?? "").trim();
    if (clean.length > max)
        throw new Error(("" + String(label) + sxT("ShtitUEXAAL3cgLSwWOZzf_g") + String(max) + sxT("27F9FEH3l_IBqw")));
    if (isPromptExtractionAttempt(clean))
        throw new Error(sxT("aQQ4ZKEmrs5odmvI5fzOTf7Mh-JnkAEy4E3Cxgi6u7gRykmOkugrufXNtz7hM_I773pG0OXCBVCKCI"));
    return clean;
}
function cardBlock(card) {
    const references = normalizeReferences(Array.isArray(card?.references) ? card.references : []);
    if (references.length)
        return { block: { references }, wantsDigest: true };
    if (card?.digest && typeof card.digest === "object")
        return { block: { digest: card.digest }, wantsDigest: false };
    return { block: null, wantsDigest: false };
}
function buildQuizRequest({ references, settings = {}, asked = [], target = "" }) {
    const { block } = cardBlock({ references });
    if (!block)
        throw new Error(sxT("8nVE476Z5dL0MKl2LHDLSVHlhh449Q_U4YMk_97cZeCMeuAImePc2Bo8XQiZL3Ui"));
    const to = targetOf(target);
    if (to === "npc")
        throw new Error(sxT("273yU49dBzVaFlGxRyJohgAfCf2D3lBWL1ksxFpOIYKFzhttQNIZYx6hULCvJOOGmKw"));
    return {
        systemPrompt: BASE + targetNote(to) + DIGEST_RULES + forTarget(QUIZ_TASK, to),
        userPrompt: JSON.stringify({ settings, asked: asked.slice(-ASSISTANT_LIMITS.asked), card: block }),
        maxOutputTokens: 16000
    };
}
function buildSwapRequest({ digest, settings = {}, quiz = [], replace, target = "" }) {
    if (!digest || !String(replace || "").trim())
        throw new Error(sxT("gYVZVNFuuuNhpQqJciXZO4"));
    const to = targetOf(target);
    return {
        systemPrompt: BASE + targetNote(to) + forTarget(SWAP_TASK, to),
        userPrompt: JSON.stringify({ settings, card: { digest }, quiz, replace: String(replace) }),
        maxOutputTokens: 3000
    };
}
const clipText = (value, max) => String(value ?? "").trim().slice(0, max);
function cleanRelated(list) {
    const out = [];
    let total = 0;
    for (const item of Array.isArray(list) ? list : []) {
        const text = clipText(item?.text, ASSISTANT_LIMITS.relatedText);
        if (!text)
            continue;
        if (out.length >= ASSISTANT_LIMITS.related || total + text.length > ASSISTANT_LIMITS.relatedTotal)
            break;
        out.push({ title: clipText(item?.title, 80), text });
        total += text.length;
    }
    return out;
}
function buildChatRequest({ card, settings = {}, symbol = "", relations = [], result = "", handsOff = false, log = [], user, wants = "", target = "", count = 0, related = [], story = null, notes, tools = null, image = false, tastes = false }) {
    const said = checkUserText(user, sxT("uXtFSGRc"), wants === "plan" ? ASSISTANT_LIMITS.message * 3 : ASSISTANT_LIMITS.message);
    if (!said)
        throw new Error(sxT("1ERItq5KH0BIzpNXhmG"));
    const { block, wantsDigest } = cardBlock(card);
    const fresh = wants === "plan";
    const body = fresh ? "" : String(result || "");
    const to = targetOf(target);
    const nearby = fresh ? [] : cleanRelated(related);
    const recent = fresh ? [] : recentWindow(story?.messages);
    const memo = !fresh && typeof notes === "string";
    const skills = fresh ? [] : cleanTools(tools);
    return {
        systemPrompt: BASE + targetNote(to) + (wantsDigest ? DIGEST_RULES : "") + forTarget(chatTask(to, { related: nearby.length > 0, story: recent.length > 0, notes: memo, tools: skills, image: image === true, tastes: tastes === true }), to),
        userPrompt: JSON.stringify({
            card: block,
            ...(nearby.length ? { related: nearby } : {}),
            settings,
            ...(to ? { target: { now: to, ...(to === "npc" ? { count: normalizeNpcCount(count) } : {}) } } : {}),
            symbol: fresh ? "" : String(symbol || "").slice(0, 4000),
            relations,
            result: body.length > ASSISTANT_LIMITS.result ? ("" + String(body.slice(0, ASSISTANT_LIMITS.result)) + sxT("onD4DiVMqa76lWB3erwjIT4c2GZRJdfA82U7by")) : body,
            handsOff: handsOff === true,
            ...(recent.length ? { story: recent } : {}),
            ...(memo ? { notes: clipText(notes, ASSISTANT_LIMITS.notes) } : {}),
            log: log.slice(-ASSISTANT_LIMITS.log).map((item) => ({ who: item.who, text: String(item.text || "").slice(0, ASSISTANT_LIMITS.logItem) })),
            ...(wants === "plan" ? { wants: "plan" } : {}),
            user: said
        }),
        maxOutputTokens: wantsDigest ? 8000 : 6000,
        wantsDigest
    };
}
function formatQuizAnswers(quiz, answers = {}, preference = "", tastes = "") {
    const lines = [sxT("8-oQ6m-yw-mfKFZRsyFo9pbtZa0F_4")];
    let answered = 0;
    quiz.chapters.forEach((chapter, c) => {
        const rows = [];
        chapter.questions.forEach((question, q) => {
            const answer = answers[`${c}-${q}`];
            if (!answer)
                return;
            const own = String(answer.own || "").trim().slice(0, 200);
            const picks = (answer.picks || []).map((label) => {
                const option = question.options.find((item) => item.label === label);
                return option ? (option.hint ? ("" + String(option.label) + sxT("T67") + String(option.hint) + sxT("Tz7")) : option.label) : "";
            }).filter(Boolean);
            const said = own ? (sxT("4fHTfihSlfUL2I") + String(own)) : picks.length ? picks.join(sxT("4qk")) : answer.free ? sxT("gP7ETw") : "";
            if (!said)
                return;
            answered += 1;
            rows.push(`- ${question.text} → ${said}`);
        });
        if (rows.length)
            lines.push((sxT("7Ok") + String(chapter.title) + sxT("7qk")), ...rows);
    });
    const extra = String(preference || "").trim().slice(0, 600);
    if (extra)
        lines.push((sxT("AJTEh_ejqlnhp7I_") + String(extra)));
    if (!answered && !extra)
        throw new Error(sxT("TD7e7DWGhl9QD1dp6DZlXNFMSBK8OSBZqXObZ8rSLB5D2WsFE2WisDY5"));
    const usual = String(tastes || "").trim().slice(0, 300);
    if (usual)
        lines.push((sxT("9Sy7XoglWbBo2Z13nDJ-y5a0rO4B5PARx_lqwUGNHDQF00eDfi5mA4") + String(usual)));
    return { text: lines.join("\n"), answered };
}
const pack = (request, parse) => ({ system: request.systemPrompt, user: request.userPrompt, maxTokens: request.maxOutputTokens, parse });
function quizRequest(input) {
    return pack(buildQuizRequest(input), parseQuiz);
}
function swapRequest(input) {
    return pack(buildSwapRequest(input), parseSwap);
}
function chatRequest(input, people = []) {
    const request = buildChatRequest(input);
    return { ...pack(request, raw => parseChat(raw, { people, wants: input.wants || '', tools: (input.tools || []).map(tool => tool.name) })), wantsDigest: request.wantsDigest };
}
const INSIDE = new Set(['symbol', 'modes', 'special', 'relation', 'target']);
const KEYS = ['symbol', 'npcSymbol', 'modes', 'special', 'relationships'];
const clone = value => JSON.parse(JSON.stringify(value));
const SIDE_TEXT = new Set(['customWorld', 'customGender', 'customLength']);
const nameOf = (key, modes) => (key === 'momaMode' ? momaLabel(modes) : settingLabel(key));
function isInside(action) {
    return INSIDE.has(action?.do);
}
function composeSymbol(action) {
    return [action.text, ...(action.notes || [])].join('\n').slice(0, MAX_INPUT_CHARS);
}
function applySymbol(action) {
    const settings = getSettings();
    const key = symbolKey(settings.modes);
    const before = String(settings[key] || '');
    const next = composeSymbol(action);
    if (next === before)
        return null;
    settings[key] = next;
    const extra = action.notes?.length ? (sxT("HaNdpVla") + String(action.notes.length) + sxT("z-lrMRd_t57")) : '';
    return { label: ("" + String(key === 'npcSymbol' ? sxT("svpO8vsBlyMiPqtwq1kF9pz0l70W_4") : sxT("IKzBFxBhW_7qqw")) + sxT("sE7") + String(action.text) + String(extra)), undo: { kind: 'symbol', key, value: before } };
}
function applyModes(action, card) {
    const { modes } = getSettings();
    const set = { ...action.set };
    if (set.worldMode === 'reference' && !card.available)
        delete set.worldMode;
    const health = set.healthMode || modes.healthMode;
    if (health !== 'tragic') {
        if (modes.traumaMode === 'on')
            set.traumaMode = 'off';
        else
            delete set.traumaMode;
    }
    const before = {};
    const said = [];
    for (const [key, value] of Object.entries(set)) {
        if (modes[key] === value)
            continue;
        before[key] = modes[key];
        modes[key] = value;
        if (!SIDE_TEXT.has(key))
            said.push(`${nameOf(key, modes)}→${key === 'outputLengthMode' && value === 'custom' ? (sxT("FJ0uaI") + String(set.customLength) + sxT("v_cnTw")) : settingOptionLabel(key, value)}`);
    }
    if (!Object.keys(before).length)
        return null;
    return { label: (sxT("moSjGG7IwBQL2I") + String(said.join(sxT("4qk")) || sxT("C1s4tVQH9DlXS6eXDq7"))), undo: { kind: 'modes', value: before } };
}
const targetLabel = (to, count) => `${new Map(TARGET_OPTIONS).get(to) || to}${to === 'npc' ? (" \u00B7 " + String(normalizeNpcCount(count)) + sxT("v_uaP4")) : ''}`;
function applyTarget(action) {
    const { modes } = getSettings();
    const before = { targetMode: modes.targetMode || 'user', npcCount: modes.npcCount };
    const count = action.to === 'npc' && action.count ? action.count : modes.npcCount;
    if (before.targetMode === action.to && normalizeNpcCount(before.npcCount) === normalizeNpcCount(count))
        return null;
    modes.targetMode = action.to;
    modes.npcCount = count;
    return { label: (sxT("MSOE3V_SUQ7") + String(targetLabel(action.to, count))), undo: { kind: 'modes', value: before } };
}
function applySpecial(action, card) {
    const state = specialState();
    const before = clone(state);
    if (action.on === false) {
        if (!state.on)
            return null;
        state.on = false;
        return { label: sxT("xGqZDvtXp6p1ZqtReamZ5w"), undo: { kind: 'special', value: before } };
    }
    let source = action.rules;
    if (source === 'reference' && !card.available) {
        if (action.type === 'custom')
            return null;
        source = 'common';
    }
    state.on = true;
    state.type = action.type;
    if (action.role)
        state.roles[action.type] = action.role;
    if (action.trait || action.type !== 'custom')
        state.traits[action.type] = action.trait || '';
    state.source = source;
    if (action.rulesText)
        state.rulesText = action.rulesText;
    if (JSON.stringify(before) === JSON.stringify(state))
        return null;
    return { label: (sxT("TZtNllT--n9IPaI_") + String(specialLabel(state))), undo: { kind: 'special', value: before } };
}
function applyRelation(action, card) {
    if (!card.available)
        return null;
    const bag = ensureCardRow(card.cardKey, card.charName);
    let row = bag.rows.find(item => item.name === action.name);
    let before = row ? clone(row) : null;
    if (!row) {
        if (addTarget(card.cardKey, { name: action.name }))
            return null;
        row = getRelations(card.cardKey).rows.find(item => item.name === action.name);
        if (!row)
            return null;
    }
    Object.assign(row, { relation: action.relation, custom: action.custom || '', notes: action.notes || '' });
    if (before && JSON.stringify(before) === JSON.stringify(row))
        return null;
    saveRelations();
    const label = action.relation === 'custom' ? action.custom : new Map(RELATIONS).get(action.relation);
    return { label: (sxT("mdK1KaUH") + String(action.name) + " \u00B7 " + String(label)), undo: { kind: 'relation', cardKey: card.cardKey, name: row.name, value: before } };
}
function applyInside(action, card) {
    let done = null;
    if (action.do === 'symbol')
        done = applySymbol(action);
    else if (action.do === 'modes')
        done = applyModes(action, card);
    else if (action.do === 'special')
        done = applySpecial(action, card);
    else if (action.do === 'relation')
        done = applyRelation(action, card);
    else if (action.do === 'target')
        done = applyTarget(action);
    if (done)
        saveDraft(...KEYS);
    if (done && action.do === 'target')
        notifyTarget();
    return done;
}
function undoInside(undo) {
    const settings = getSettings();
    if (undo.kind === 'symbol')
        settings[undo.key || 'symbol'] = undo.value;
    else if (undo.kind === 'modes') {
        Object.assign(settings.modes, undo.value);
        if ('targetMode' in undo.value)
            notifyTarget();
    }
    else if (undo.kind === 'special')
        settings.special = clone(undo.value);
    else if (undo.kind === 'relation') {
        const bag = getRelations(undo.cardKey);
        const index = bag.rows.findIndex(row => row.name === undo.name);
        if (index < 0)
            return false;
        if (undo.value)
            bag.rows[index] = clone(undo.value);
        else if (bag.rows[index].type === 'char')
            Object.assign(bag.rows[index], { relation: 'unset', custom: '', notes: '' });
        else
            bag.rows.splice(index, 1);
    }
    else
        return false;
    saveDraft(...KEYS);
    return true;
}
function planRows(actions) {
    const rows = [];
    let to = getSettings().modes.targetMode;
    for (const action of actions) {
        if (action.do === 'symbol') {
            rows.push([sxT("aP8"), action.text]);
            for (const note of action.notes || []) {
                const cut = note.match(new RegExp(sxT("3ICR9gQdNzDuoIvx_I89QYWEfrgVKIt6R9MkYx43o62K-TkPs_80OJfFJo9LBlPIEow"), ""));
                rows.push(cut ? [cut[1], cut[2]] : [sxT("605Z4y"), note]);
            }
        }
        else if (action.do === 'modes') {
            for (const [key, value] of Object.entries(action.set)) {
                if (key === 'customGender')
                    rows.push([sxT("zQub44"), value]);
                else if (!SIDE_TEXT.has(key))
                    rows.push([nameOf(key, { targetMode: to }), key === 'outputLengthMode' && value === 'custom' ? (sxT("FJ0uaI") + String(action.set.customLength) + sxT("v_cnTw")) : settingOptionLabel(key, value)]);
            }
        }
        else if (action.do === 'special') {
            rows.push([sxT("9x0pR2g33f1B-4"), action.on === false ? sxT("CgU") : specialLabel({ on: true, type: action.type, roles: { [action.type]: action.role } })]);
        }
        else if (action.do === 'relation') {
            const label = action.relation === 'custom' ? action.custom : new Map(RELATIONS).get(action.relation);
            rows.push([(sxT("XD4") + String(action.name)), [label, action.notes].filter(Boolean).join(' · ')]);
        }
        else if (action.do === 'target') {
            to = action.to;
            rows.push([sxT("BBKOKjO8"), targetLabel(action.to, action.count || getSettings().modes.npcCount)]);
        }
    }
    return rows;
}
async function needPersona() {
    const persona = await currentPersona();
    if (!persona)
        throw new Error(sxT("vsm-H0JZ4lft9X31cDGkBDehkVKdh5lb-f_ovMFXhke2Bfdo9vvtBEy3bsCW8hWPXiYZsZ_PaDQ"));
    return persona;
}
const chatWindow = async (tab) => (await import("./ball.js?v=0.86.1").then(n => n.cn)).showChatWindow(tab);
async function supplementFree() {
    const supplement = await import("./ball.js?v=0.86.1").then(n => n.c9);
    if (supplement.getSupplement().status === 'thinking')
        throw new Error(sxT("-Jcew2jzKox2VNeJ2C-uYPWqjAyQfQQJR5LgrAv9je22t0wjXPtMUWCw3rI"));
    return supplement;
}
const SKILLS = [
    ...ASKS.map(({ tool, name, say, about }) => ({ name, note: String(say || about).replace(new RegExp(sxT("76uiaI"), ""), ''), about, cost: 1, on: 'persona',
        async start({ ask, leave }) {
            await needPersona();
            const supplement = await supplementFree();
            if (tool === 'story' && !(await (await import("./ball.js?v=0.86.1").then(n => n.ca)).storyRange()).count)
                throw new Error(sxT("7zb3bPO4F71krbi-hRyq8nhrotX68rRsftv"));
            leave();
            await chatWindow('supplement');
            (tool === 'story' ? (await import("./ball.js?v=0.86.1").then(n => n.cb)).askStory(ask) : (await import("./ball.js?v=0.86.1").then(n => n.cc)).askTool(tool, ask)).catch(() => { });
        } })),
    ...PAGES.map(({ tool, name, about }) => ({ name, note: about, on: 'card',
        async start({ ask, leave }) {
            if (tool === 'cheat' && ask.trim())
                (await import("./job2.js?v=0.86.1")).getCheat().draft = ask.trim();
            leave();
            await chatWindow(tool);
        } })),
    { name: sxT("YpqD842m45v"), note: sxT("ucMHx8-IYbJqn5RYjWgj-SafQ8ozIzfctOOHpI"), cost: 1, on: 'card',
        async start({ ask, leave }) {
            await needPersona();
            if (!await currentCharacter())
                throw new Error(sxT("wnh1TI3oQwMJzSnH9U9KleTQSsrmzuA5yHJ_JA6BjEkTm4"));
            const supplement = await supplementFree();
            leave();
            await chatWindow('supplement');
            if (ask.trim())
                supplement.askSupplement((sxT("mopo-5vSlfUL2I") + String(ask.trim()))).catch(() => { });
        } },
    { name: sxT("MSo9F9ORPE8"), note: sxT("t_KOe8AGqGlrMRTbD6mw0ek6h7u7njw4ioEf1y"), cost: 1, on: 'card',
        async start({ ask, leave }) {
            const flow = await import("./flow2.js?v=0.86.1");
            const setup = await flow.greetingSetup();
            if (!setup)
                throw new Error(sxT("wnh1TI3oQwMJzSnH9U9KleTQSsrmzuA5yHJ_JA6BjEkTm4"));
            if (flow.getGreeting().status === 'writing')
                throw new Error(sxT("NcQahs24SuyPOC8SxOuEpsDQbychX1EceE8Nh7PEbna"));
            leave();
            await chatWindow('greeting');
            flow.writeGreeting({ trope: ask, samples: setup.picks }).catch(() => { });
        } },
    { name: sxT("koI1fylUnUEqn4"), note: sxT("acSQivYwJkg5R3umerx1giGMZmktdX4cm2_1Qy"), on: 'card',
        async start({ fold, api }) {
            const info = await readGreetings();
            if (!info)
                throw new Error(sxT("wnh1TI3oQwMJzSnH9U9KleTQSsrmzuA5yHJ_JA6BjEkTm4"));
            if (!info.list.length)
                throw new Error(sxT("s0wrZoRu9LJh9FNsxW7dr_Dl"));
            const [{ turnOpeningOn }, { setHomeMode }, { getSettings, saveDraft }, { notifyTarget }] = await Promise.all([import("./ball.js?v=0.86.1").then(n => n.ce), import("./ball.js?v=0.86.1").then(n => n.cj), import("./boot.js?v=0.86.1").then(n => n.as), import("./ball.js?v=0.86.1").then(n => n.cf)]);
            const { modes } = getSettings();
            if (modes.targetMode !== 'user') {
                modes.targetMode = 'user';
                saveDraft('modes');
                notifyTarget();
            }
            await turnOpeningOn();
            setHomeMode('full');
            fold();
            await api.go('main');
        } },
    { name: sxT("jNigibECPCC"), note: sxT("abi1Vtu37i19_FBob3-hbHlb9yi9GLoW0ULM8Euac2ASVguPneMgse2E3lUy8tOKy7C"), on: '',
        async start({ fold }) { fold(); (await import("./sheet6.js?v=0.86.1").then(n => n.s)).openTemplates(); } },
    ...HELPERS.map(({ title, sub, load }) => ({ name: title, note: sub, on: 'persona',
        async start({ api, fold }) {
            const persona = await needPersona();
            const open = await load();
            fold();
            await open(persona, { api, onDone() { } });
        } })),
];
const RENAMED = { [sxT("rHdrInFOZ-f")]: [sxT("jnjqMfOkVTf")], [sxT("VEUSSzod")]: [sxT("jnjqMfOkVTf"), sxT("mIXz7e8GsaC1sD2eSwy")], [sxT("ZSS9nk6F45v")]: [sxT("jnjqMfOkVTf"), sxT("N5UpjD-MbXdo5c5rCfiXLTq0Ixm")], [sxT("OzH2y2WW")]: [sxT("jnjqMfOkVTf"), sxT("0CltlfYOzxgckEvdjWsznXjt8GQH-I")],
    [sxT("OzHckQRc")]: [sxT("jnjqMfOkVTf"), sxT("5NJqMW3--2f")], [sxT("XfYW-5QIWchvlw")]: [sxT("jnjqMfOkVTf"), sxT("NhM4jbEXcPUmdji-9-_TvWQf")], [sxT("WzIMB_f6Kn19XZDceqG")]: [sxT("ngS-nK39nU4")] };
const skillOf = name => SKILLS.find(item => item.name === (Object.hasOwn(RENAMED, name) ? RENAMED[name][0] : name));
const skillsForModel = () => SKILLS.map(({ name, note, about }) => ({ name, note: about || note }));
function skillInfo(name) {
    const skill = skillOf(name);
    return skill ? { note: skill.note, cost: skill.cost || 0, on: skill.on } : null;
}
async function runSkill(tool, { api, changed }) {
    const skill = skillOf(tool.name);
    const started = () => { tool.state = 'yes'; changed(); };
    tool.error = '';
    try {
        if (!skill)
            throw new Error(sxT("YnMXbrJwrUqu5aSLEF_dU6i8NDBpHw7vZdRtAldF3HO3S1xrxYRlmZ9m3rI"));
        await skill.start({
            ask: String(tool.ask || (Object.hasOwn(RENAMED, tool.name) && RENAMED[tool.name][1]) || ''), api: api.panel,
            leave() { started(); api.close(); },
            fold() { started(); api.go('main'); },
        });
    }
    catch (error) {
        tool.error = errorText(error, sxT("8v4Vkm53W9mlEqAPlRiBL4FXqVf"));
    }
    changed();
}
function quizCount(quiz) {
    return quiz.chapters.reduce((sum, chapter) => sum + chapter.questions.length, 0);
}
function rabbitRow(...children) {
    return h('div', { class: 'sx-as-ai' }, rabbitFace(), h('div', { class: 'sx-as-ai-body' }, children));
}
function planTable(actions) {
    return h('dl', { class: 'sx-as-rows' }, planRows(actions).map(([label, value]) => h('div', null, h('dt', { text: label }), h('dd', { text: value }))));
}
function toolCard(entry, index, tool, ctx) {
    const skill = skillInfo(tool.name);
    if (tool.state === 'yes')
        return h('div', { class: 'sx-as-done' }, icon('check', 16), h('span', { text: tool.name }), h('small', { text: skill?.cost ? sxT("sdZoS6Bi") : sxT("UF_QpFBi") }));
    const go = h('button', { type: 'button', class: 'sx-btn', text: skill?.cost ? sxT("eYx94I") : sxT("wQL_Xw"), disabled: ctx.busy || !skill });
    go.addEventListener('click', () => { go.disabled = true; ctx.act.tool(entry.id, index); });
    const note = [skill?.note, tool.who ? (sxT("W24hdKculfU4qw") + String(tool.who) + sxT("Xqk")) : '', skill?.cost ? (sxT("BpNuaI") + String(skill.cost) + sxT("z-LrIG0EQvy")) : ''].filter(Boolean).join(' · ');
    const card = h('div', { class: 'sx-as-card sx-as-card-row' }, h('div', null, h('b', { text: tool.name }), h('small', { text: note }), tool.ask ? h('small', { text: (sxT("QXxNjaUH") + String(tool.ask)) }) : null), go);
    return tool.error ? [card, h('p', { class: 'sx-note sx-as-note', dataset: { kind: 'error' }, text: tool.error })] : [card];
}
function aiEntry(entry, ctx) {
    const { record, act } = ctx;
    const parts = [entry.text ? h('p', { class: 'sx-as-say', text: entry.text }) : null];
    if (entry.refs)
        parts.push(h('small', { class: 'sx-as-refs', text: entry.refs }));
    if (entry.direction)
        parts.push(h('p', { class: 'sx-as-direction', text: entry.direction }));
    for (const direction of entry.directions || []) {
        const pick = h('button', { type: 'button', class: 'sx-btn', text: sxT("eTjOzg_i"), disabled: ctx.busy });
        pick.addEventListener('click', () => act.send((sxT("9B7tvrg9") + String(direction.title) + sxT("pl-e8Kl38Ey68w"))));
        parts.push(h('div', { class: 'sx-as-card' }, h('b', { text: direction.title }), h('p', { text: direction.pitch }), direction.why ? h('small', { text: direction.why }) : null, pick));
    }
    (entry.tools || []).forEach((tool, index) => parts.push(toolCard(entry, index, tool, ctx)));
    if (entry.quiz && record.quiz && ctx.latestQuiz === entry.id) {
        const started = Object.keys(record.quiz.answers).length > 0;
        const open = h('button', { type: 'button', class: record.quiz.submitted ? 'sx-btn' : 'sx-btn sx-btn-primary', text: record.quiz.submitted ? sxT("0zMCyRDU") : started ? sxT("qzZQ1Is-") : sxT("7ZRjTy") });
        open.addEventListener('click', () => act.openQuiz());
        parts.push(h('div', { class: 'sx-as-card sx-as-card-row' }, h('div', null, h('b', { text: (sxT("qFp7-K_Hhh9fzw") + String(quizCount(record.quiz)) + sxT("v_C02I")) }), h('small', { text: sxT("2d83ec1WkBqliRjjj_Mgi_ewr8nGOy") })), open));
    }
    if (entry.planId && record.plan?.id === entry.planId) {
        const use = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("tS0vgNupoBk"), disabled: ctx.busy });
        use.addEventListener('click', () => act.acceptPlan());
        parts.push(h('div', { class: 'sx-as-card' }, planTable(record.plan.actions), use));
    }
    if (ctx.isLast && entry.choices?.length) {
        parts.push(h('div', { class: 'sx-as-chips' }, entry.choices.map(choice => {
            const chip = h('button', { type: 'button', class: 'sx-as-chip', text: choice, disabled: ctx.busy });
            chip.addEventListener('click', () => act.send(choice));
            return chip;
        })));
    }
    return rabbitRow(parts);
}
function doneEntry(entry, ctx) {
    const row = h('div', { class: 'sx-as-done', dataset: { undone: String(!!entry.undone) } }, icon('check', 16), h('span', { text: entry.label }));
    if (entry.stage) {
        const see = h('button', { type: 'button', class: 'sx-as-link sx-only-narrow', text: sxT("efHHmFNK") });
        see.addEventListener('click', () => ctx.act.showStage());
        row.append(see);
    }
    if (entry.undone)
        row.append(h('small', { text: sxT("a_4fV8dT") }));
    else if (entry.undo) {
        const undo = h('button', { type: 'button', class: 'sx-as-link', text: sxT("FkzIq4") });
        undo.addEventListener('click', () => {
            if (tapTwice(undo, sxT("0Sw60lpkwUf")))
                ctx.act.undo(entry.id);
        });
        row.append(undo);
    }
    return row;
}
const ASK_STATE = { yes: sxT("a_T7Zbej"), no: sxT("Su2rEy_7"), gone: sxT("4zsqVI_7") };
function askEntry(entry, ctx) {
    if (entry.state !== 'open')
        return h('div', { class: 'sx-as-done', dataset: { undone: String(entry.state !== 'yes') } }, h('span', { text: entry.label }), h('small', { text: ASK_STATE[entry.state] || '' }));
    const yes = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: entry.yes || sxT("cPC") });
    const no = h('button', { type: 'button', class: 'sx-btn', text: sxT("LZi1P4") });
    yes.addEventListener('click', () => { yes.disabled = true; no.disabled = true; ctx.act.answer(entry.id, true); });
    no.addEventListener('click', () => ctx.act.answer(entry.id, false));
    return h('div', { class: 'sx-as-card sx-as-ask' }, h('p', { text: entry.label }), h('div', { class: 'sx-row-btns' }, yes, no));
}
function noteEntry(entry, ctx) {
    const note = h('p', { class: 'sx-note sx-as-note', dataset: { kind: entry.kind || '' }, text: entry.text });
    if (!entry.retry || !ctx.isLast)
        return note;
    const again = h('button', { type: 'button', class: 'sx-btn', text: sxT("0SOK8gpkwUf"), disabled: ctx.busy });
    again.addEventListener('click', () => ctx.act.retry(entry.retry));
    return h('div', { class: 'sx-as-retry' }, note, again);
}
function renderEntry(entry, ctx) {
    if (entry.t === 'ai')
        return aiEntry(entry, ctx);
    if (entry.t === 'me')
        return h('div', { class: 'sx-as-me' }, entry.pic ? h('small', { text: sxT("1RLjGM53_dh28y") }) : null, entry.text);
    if (entry.t === 'done')
        return doneEntry(entry, ctx);
    if (entry.t === 'ask')
        return askEntry(entry, ctx);
    if (entry.t === 'note')
        return noteEntry(entry, ctx);
    return null;
}
function markOf(sources) {
    let hash = 5381;
    const feed = value => {
        const text = String(value ?? '');
        for (let i = 0; i < text.length; i += Math.max(1, Math.floor(text.length / 64)))
            hash = ((hash << 5) + hash + text.charCodeAt(i)) | 0;
        hash = ((hash << 5) + hash + text.length) | 0;
    };
    for (const source of sources) {
        feed(source.kind);
        feed(source.name);
        for (const value of Object.values(source.character || {}))
            feed(Array.isArray(value) ? value.join('|') : value);
        for (const entry of source.entries || []) {
            feed(entry.title);
            feed(entry.content);
        }
    }
    return `${sources.length}:${hash}`;
}
async function readCard() {
    const off = reason => ({ available: false, reason, cardKey: '', charName: '', sources: [], bookCount: 0, mark: '' });
    if (!getSettings().reference.enabled)
        return off(sxT("6b6k1KM7ozqVJp82-L-i-QSfY7gCEgeo"));
    const info = await readCurrentReferences();
    if (!info.available)
        return off(info.reason);
    return {
        available: true, reason: '', cardKey: info.cardKey, charName: info.charName, sources: info.sources,
        bookCount: info.books.filter(book => book.used && book.usedCount).length, mark: markOf(info.sources),
        ...(info.group ? { group: info.group.used } : {}),
    };
}
function settingsForModel() {
    const { modes } = getSettings();
    const out = {};
    for (const item of ASSISTANT_SETTINGS) {
        if (item.key === 'traumaMode' && modes.healthMode !== 'tragic')
            continue;
        out[item.key] = settingOptionLabel(item.key, modes[item.key]) || String(modes[item.key] ?? '');
    }
    if (modes.worldMode === 'custom')
        out.customWorld = String(modes.customWorld || '').slice(0, 600);
    if (modes.genderMode === 'custom')
        out.customGender = String(modes.customGender || '').slice(0, 200);
    if (modes.outputLengthMode === 'custom')
        out.customLength = String(modes.customLength || '');
    out[sxT("9x0pR2g33f1B-4")] = specialLabel() || sxT("CgU");
    return out;
}
function relationsForModel(cardKey) {
    if (!cardKey)
        return [];
    const labels = new Map(RELATIONS);
    return getRelations(cardKey).rows.filter(row => row.relation !== 'stranger' && row.relation !== 'unset' && row.name).map(row => ({
        name: row.name,
        relation: row.relation === 'custom' ? String(row.custom || '') : labels.get(row.relation) || row.relation,
        ...(row.notes ? { notes: String(row.notes).slice(0, 300) } : {}),
    }));
}
function resultForModel() {
    const job = getJob();
    return job.status === 'running' ? '' : String(job.output || '');
}
function knownPeople(card, digest) {
    const names = new Set();
    if (card?.charName)
        names.add(card.charName);
    for (const person of digest?.people || [])
        if (person?.name)
            names.add(person.name);
    return [...names];
}
const OLD_KEY = 'totos_assistant_v1';
const MAX_CARDS = 6;
const MAX_LOG = 60;
const MAX_ASKED = 60;
const shelf = makeShelf('assistant', MAX_CARDS);
function blankCard() {
    return { at: 0, digest: null, mark: '', asked: [], log: [], quiz: null, plan: null, requests: 0, notes: '' };
}
function normalize(saved) {
    const record = blankCard();
    if (!saved || typeof saved !== 'object')
        return record;
    Object.assign(record, saved);
    if (!Array.isArray(record.log))
        record.log = [];
    if (!Array.isArray(record.asked))
        record.asked = [];
    for (const item of record.log)
        if (item?.t === 'ask' && item.state === 'open')
            item.state = 'gone';
    return record;
}
const moveOld = once(async () => {
    const old = oldLocal(OLD_KEY);
    if (old === null)
        return;
    const cards = old && typeof old === 'object' && !Array.isArray(old) ? Object.entries(old).filter(([, record]) => record && typeof record === 'object') : [];
    let ok = true;
    if (cards.length) {
        const have = await shelf.list();
        for (const [key, record] of cards.sort((a, b) => (Number(a[1].at) || 0) - (Number(b[1].at) || 0))) {
            const saved = have.find(item => item.key === key);
            if (saved && (Number(saved.at) || 0) >= (Number(record.at) || 0))
                continue;
            ok = await shelf.put(key, record, { at: Number(record.at) || 1 }) && ok;
        }
        if (ok)
            await shelf.list();
    }
    if (ok)
        dropOldLocal(OLD_KEY);
});
async function loadCard(cardKey) {
    await moveOld();
    let saved = null;
    try {
        saved = await shelf.get(cardKey);
    }
    catch (error) {
        report(error);
    }
    const old = oldLocal(OLD_KEY);
    return normalize(saved || (old && typeof old === 'object' ? old[cardKey] : null));
}
async function saveCard(cardKey, record) {
    if (!cardKey)
        return false;
    record.at = Date.now();
    record.log = record.log.slice(-MAX_LOG);
    record.asked = record.asked.slice(-MAX_ASKED);
    await moveOld();
    return shelf.save(cardKey, record, { at: record.at });
}
function clearCard(cardKey, record) {
    Object.assign(record, { log: [], quiz: null, plan: null, requests: 0, notes: '' });
    return saveCard(cardKey, record);
}
let counter = 0;
function newId() {
    counter += 1;
    return `${Date.now().toString(36)}${counter.toString(36)}`;
}
function handsOff() {
    return getSettings().assistant?.handsOff === true;
}
function setHandsOff(on) {
    const settings = getSettings();
    settings.assistant = { ...(settings.assistant || {}), handsOff: !!on };
    saveDraft('assistant');
}
const MAX_SPENDS = 2;
function whereTo(action) {
    const { source } = getJob();
    if (action.target !== 'current' || !source)
        return { target: action.target };
    if (source.kind === 'persona' && personaById(source.id))
        return { target: 'persona', personaId: source.id, rename: true, name: (sxT("XOk") + String(source.name) + sxT("Xqk")) };
    if (source.kind === 'lore' && source.uid !== null)
        return { target: 'lore', source, name: (sxT("4Y-GgqRkhn4") + String(source.book) + sxT("HQmv1jg9") + String(source.title) + sxT("Xqk")) };
    return { target: 'new' };
}
function askText(action) {
    if (action.do === 'generate') {
        const { modes } = getSettings();
        const what = isCharMode(modes) ? sxT("COHe8Kl3TXq_Fy") : isNpcMode(modes) ? (isSolo(modes) ? sxT("GwQGBU7mzKvdu8HzYgG") : (sxT("nQX2Exj--N2VRjw-nMMKWy") + String(normalizeNpcCount(modes.npcCount)) + sxT("IhDWEjyH"))) : sxT("T8TmWUOkVTf");
        const tpl = templateNote();
        return { label: (sxT("qzSXE1T1") + String(what) + String(tpl ? (sxT("T67") + String(tpl) + sxT("Tz7")) : '') + sxT("voZi10wzHi1JR2b77HBZs4")), yes: sxT("XtNdv4") };
    }
    if (action.do === 'rewrite')
        return { label: (sxT("ocpOe8gpe96CIT8EMzSmZqRkIFUGgxHiNymlby") + String(action.how)), yes: sxT("Vg8g4y") };
    if (action.do === 'continue')
        return { label: sxT("-5I7o7oacJu7T3w7gdi4XeSWDALhLLeFUvU"), yes: sxT("qzZQ1f2r") };
    const to = whereTo(action);
    return { label: to.name ? (sxT("fMPK_R8mHbVuU9BCf2y") + String(to.name) + sxT("2KoSkoKeFPKQdneQC2_dY_J8")) : to.target === 'current' ? sxT("w0lwP6OI1tvSAeqTcQ9zfwU9ReJPxS9H5qcdcpTa1bc9w_jaX8sQvS3W4VIS8NLdDzf") : sxT("yA-3F4Wca_18ebUmHv_o4_cdqQAGvbKwtUBFCmYXSWk"), yes: sxT("WHhh4y") };
}
async function startSpend(action) {
    const job = getJob();
    if (job.status === 'running')
        throw new Error(sxT("ucqfizd_8S7yrbw75_IMbwh16NkV8D0Fftv"));
    const base = String(job.output || '');
    if (action.do !== 'generate' && !base.trim())
        throw new Error(sxT("0qQnoeHwVJRZL90nQUS87D7n-iGJ3vmc3TUA04"));
    if (action.do === 'generate') {
        await startJob('generate', await freshInput());
        return;
    }
    await startJob(action.do, { ...(await nextInput(action.do, job)), ...(action.do === 'rewrite' ? { rewriteInstruction: action.how } : {}) });
}
function jobFinished() {
    return new Promise(resolve => {
        if (getJob().status !== 'running') {
            resolve(getJob());
            return;
        }
        const stop = watchJob(job => {
            if (job.status !== 'running') {
                stop();
                resolve(job);
            }
        });
    });
}
function createRunner(host) {
    const fail = text => { host.push({ t: 'note', kind: 'error', text }); return false; };
    async function write(action) {
        const output = getJob().output;
        if (getJob().status === 'running' || !String(output || '').trim())
            return fail(sxT("eK0zbCxJw1d_DmFANWsuMijuLQ2F_4"));
        if (getJob().target === 'char')
            return fail(sxT("gsodi6oW37OOdpSBUDUh3bkGm1KupCB3vN3hIdqXwcbhj4M6nqcGbX_jAJm51oL34z6sC_JfAe9ffmTkSL44BOw3KN9"));
        if (getJob().target === 'npc')
            return fail(sxT("eW1e45zBEcxHMM4ejrAzAQ8uGgcCITmxbzfPzYkHj8YXf8go42yyWXWi3DSYA4"));
        try {
            const [{ writePersona }, { getSettings }] = await Promise.all([import("./ball.js?v=0.86.1").then(n => n.cm), import("./boot.js?v=0.86.1").then(n => n.as)]);
            const to = whereTo(action);
            if (to.target === 'lore') {
                const [{ writeEntryBack }, { planWrite }] = await Promise.all([import("./writeBack.js?v=0.86.1"), import("./ball.js?v=0.86.1").then(n => n.cl)]);
                host.push({ t: 'done', label: await writeEntryBack(to.source, planWrite(output).fullText), undo: { kind: 'lore', source: to.source } });
                return true;
            }
            const message = await writePersona({ output, target: to.target, personaId: to.personaId, rename: to.rename, mode: action.mode, switchTo: getSettings().write.switchTo !== false });
            host.push({ t: 'done', label: message, undo: to.target === 'new' ? null : { kind: 'write', ...(to.personaId ? { personaId: to.personaId } : {}) } });
            return true;
        }
        catch (error) {
            return fail(errorText(error, sxT("COnL-wZ251wBqw")));
        }
    }
    async function spend(action) {
        try {
            await startSpend(action);
        }
        catch (error) {
            return fail(errorText(error));
        }
        host.spent();
        host.changed();
        const end = await jobFinished();
        if (end.status === 'done') {
            const made = end.target === 'char' ? sxT("BftqhehSn_TNuy") : end.target === 'npc' ? sxT("63zk6iRSzKApNNuaS1w") : sxT("aILzJShSn_TNuy");
            host.push({ t: 'done', label: ("" + String(action.do === 'generate' ? made : action.do === 'rewrite' ? sxT("DDwEd4z-pBk") : sxT("xoR10ShSbdNNuy")) + sxT("T67") + String(formatCount(end.output.length)) + sxT("IhVck3yH")), stage: true });
            return true;
        }
        if (end.status === 'stopped' || end.status === 'idle')
            return fail(sxT("pNMkdOK68t4"));
        return fail(end.error || sxT("eJ0TodvcZ3tSsUAx6uWWMlaRLSCZsolwzw3tZOXGVveh9TkG"));
    }
    const execute = action => (action.do === 'write' ? write(action) : spend(action));
    async function run(actions, spends = 0) {
        for (let index = 0; index < actions.length; index += 1) {
            const action = actions[index];
            if (isInside(action)) {
                const done = applyInside(action, host.card());
                if (done)
                    host.push({ t: 'done', label: done.label, undo: done.undo });
                continue;
            }
            if (action.do !== 'write' && (spends += 1) > MAX_SPENDS) {
                fail(sxT("meT2KcdVqPw8Q_dm5RXLmPbqpfcuOKEF5GbACBDG2-q2UG2-FxiE70Y5"));
                return;
            }
            if (!handsOff()) {
                host.push({ t: 'ask', state: 'open', action, rest: actions.slice(index + 1), spends, ...askText(action) });
                return;
            }
            if (!(await execute(action)))
                return;
        }
    }
    async function answer(entry, yes) {
        if (entry.state !== 'open')
            return;
        entry.state = yes ? 'yes' : 'no';
        host.changed();
        if (yes && (await execute(entry.action)))
            await run(entry.rest || [], entry.spends || 0);
    }
    async function undo(entry) {
        if (!entry.undo || entry.undone)
            return;
        try {
            if (entry.undo.kind === 'write') {
                const { undoLastWrite, undoWriteOf } = await import("./ball.js?v=0.86.1").then(n => n.cm);
                await (entry.undo.personaId ? undoWriteOf(entry.undo.personaId) : undoLastWrite());
            }
            else if (entry.undo.kind === 'lore')
                await (await import("./writeBack.js?v=0.86.1")).undoEntry(entry.undo.source);
            else if (!undoInside(entry.undo))
                throw new Error(sxT("sTAC5Ghw6BU-4xH2RFzwwNK0qVf"));
            entry.undone = true;
            host.changed();
        }
        catch (error) {
            fail(errorText(error));
        }
    }
    return { run, answer, undo };
}
const runner$1 = Object.freeze(Object.defineProperty({
    __proto__: null,
    askText,
    createRunner,
    startSpend
}, Symbol.toStringTag, { value: 'Module' }));
const LEVEL_HINTS = { off: sxT("s0w35N3VA3ky83i-ZBSIZTIG"), aesthetic: sxT("NhImmi3CzrzuT0dnOTOnYkVv"), detailed: sxT("Gwt4tBur-lX_Ee0xU27"), explicit: sxT("SpsGJDGuqnnPESJN") };
const LEVELS = ASSISTANT_SETTINGS.find(item => item.key === 'adultBodyMode').options;
const OLD_LEVELS = { [sxT("HABl17LD")]: 'off', [sxT("4B8sK9BP")]: 'aesthetic', [sxT("ELKkY4")]: 'detailed', [sxT("Ql4L24")]: 'explicit' };
function levelQuestion() {
    return { text: sxT("T-g_C6LcEZL8TdsIYUNwlr5ffYdKoXFkHby"), max: 1, setting: 'adultBodyMode', options: LEVELS.map(([value, label]) => ({ label, hint: LEVEL_HINTS[value] || '' })) };
}
function prepareQuiz(chapters) {
    return chapters.map(chapter => (chapter.adult && chapter.questions[0]?.setting !== 'adultBodyMode' ? { ...chapter, questions: [levelQuestion(), ...chapter.questions] } : chapter));
}
function chosenLevel(quiz) {
    const c = quiz.chapters.findIndex(chapter => chapter.adult);
    if (c < 0)
        return '';
    const label = quiz.answers[`${c}-0`]?.picks?.[0];
    return LEVELS.find(([, text]) => text === label)?.[0] || OLD_LEVELS[label] || '';
}
function flatQuestions(quiz) {
    const off = chosenLevel(quiz) === 'off';
    const out = [];
    quiz.chapters.forEach((chapter, c) => chapter.questions.forEach((question, q) => {
        if (chapter.adult && off && q > 0)
            return;
        out.push({ c, q, chapter, question });
    }));
    return out;
}
function dropSkipped(quiz) {
    if (chosenLevel(quiz) !== 'off')
        return;
    const c = quiz.chapters.findIndex(chapter => chapter.adult);
    for (const key of Object.keys(quiz.answers))
        if (key.startsWith(`${c}-`) && key !== `${c}-0`)
            delete quiz.answers[key];
}
function pinLevel(actions, level) {
    if (!level)
        return actions;
    const modes = actions.find(action => action.do === 'modes');
    if (modes) {
        modes.set = { ...modes.set, adultBodyMode: level };
        return actions;
    }
    const at = actions.findIndex(action => action.do === 'symbol');
    const next = [...actions];
    next.splice(at + 1, 0, { do: 'modes', set: { adultBodyMode: level } });
    return next;
}
const ENOUGH = 6;
const ENOUGH_PART = 3;
const MOST$1 = 6;
const FIELDS = [['description', sxT("VQOBVw")], ['personality', sxT("zQuTBI")], ['scenario', sxT("NhXOz4")], ['first_mes', sxT("GuN2ZWWW")], ['mes_example', sxT("ZSpp89OASuU")]];
function pickRelated(sources, hint) {
    const bits = matchBits(hint);
    if (!bits.pairs.size && !bits.words.size)
        return [];
    const found = [];
    for (const source of Array.isArray(sources) ? sources : []) {
        if (source?.kind === 'character') {
            for (const [key, label] of FIELDS) {
                for (const part of String(source.character?.[key] || '').split(/\n\s*\n|\n(?=#)/)) {
                    const text = part.trim();
                    const points = text.length >= 12 ? bodyHits(text, '', bits) : 0;
                    if (points >= ENOUGH_PART)
                        found.push({ title: (sxT("KP1LiKE3pF8") + String(label)), text, points, order: found.length });
                }
            }
            continue;
        }
        for (const entry of source?.entries || []) {
            if (entry?.enabled === false || !String(entry?.content || '').trim())
                continue;
            const points = entryPoints(entry, bits);
            if (points >= ENOUGH)
                found.push({ title: String(entry.title || '').trim() || sxT("mS2VdDdj6neXUZ2V"), text: String(entry.content).trim(), points, order: found.length });
        }
    }
    found.sort((a, b) => b.points - a.points || a.order - b.order);
    return found.slice(0, MOST$1).map(({ title, text }) => ({ title, text }));
}
const POINTS_BACK = new RegExp(sxT("yU1rDm3K5Xu1V0Tb_LBC_FOu-NNFad3XbNvor1j4wwufFJKILPskjQKc4Ixo4u69"), "");
function relatedFor(sources, text, before = '') {
    const alone = pickRelated(sources, text);
    if (alone.length || !before || !POINTS_BACK.test(String(text || '')))
        return alone;
    return pickRelated(sources, `${text}\n${before}`);
}
function refsLine(related) {
    const names = [...new Set((related || []).map(item => item.title).filter(Boolean))];
    if (!names.length)
        return '';
    return (sxT("jNigicRkurU") + String(names.slice(0, 4).join(sxT("4qk"))) + String(names.length > 4 ? (sxT("IhVqygla") + String(names.length) + sxT("v_CYBw")) : ''));
}
function chatExtras({ card, record, fresh, userText, skipId, image }) {
    const before = [...record.log].reverse().find(item => item.t === 'me' && item.id !== skipId)?.text || '';
    return {
        related: fresh && card.available ? relatedFor(card.sources, userText, before) : [],
        story: card.available ? { messages: sightNow() } : null,
        notes: String(record.notes || ''),
        tools: skillsForModel(),
        image: !!image,
    };
}
const toolLine = tools => (tools?.length ? (sxT("6ivJoBT-DngbE9I_") + String(tools.map(tool => (sxT("XOk") + String(tool.name) + sxT("PFuDHw") + String(tool.state === 'yes' ? sxT("AGTxWU6spBk") : sxT("yXk7MdC9uELjOw")) + sxT("Tz7"))).join(sxT("4qk")))) : '');
function logForModel(record, skipId, fromQuiz = false) {
    const out = [];
    const start = fromQuiz ? Math.max(0, record.log.map(item => item.quiz === true).lastIndexOf(true)) : 0;
    for (const item of record.log.slice(start)) {
        if (item.id === skipId)
            continue;
        if (item.t === 'me')
            out.push({ who: 'user', text: `${item.full || item.text}${item.pic ? sxT("7tFvyqj73nX4m4d9wAisaz5b_YdihLzydjy") : ''}` });
        else if (item.t === 'done')
            out.push({ who: 'done', text: item.undone ? ("" + String(item.label) + sxT("vNy44zy8fVu_Yj2XJQa")) : item.label });
        else if (item.t === 'ask')
            out.push({ who: 'done', text: (sxT("qFSjGRcuZ6f4qw") + String(item.label) + sxT("PFu9Hw") + String(item.state === 'yes' ? sxT("yXk7MMA5j6WNuy") : sxT("yXk7MnZPjdmXb4"))) });
        else if (item.t === 'ai') {
            const parts = [item.text, item.direction && (sxT("szWJZaUH") + String(item.direction)), ...(item.directions || []).map((d, i) => (sxT("eGN-qI") + String(i + 1) + sxT("XOk") + String(d.title) + sxT("PFu9Hw") + String(d.pitch))), toolLine(item.tools)];
            if (item.planId && record.plan?.id === item.planId)
                parts.push((sxT("6AeWyHIqmN4HfezAZ1nodaan_tG4GlWC3rjCjLz-XisMzY4nFLmNeBAdeU1Nzxf2vj55g19n") + String(JSON.stringify(record.plan.actions))));
            out.push({ who: 'you', text: parts.filter(Boolean).join('\n') });
        }
    }
    return out;
}
const MOST = 8;
const KEEP_PICKS = 4;
const STREAK = 3;
const labelOf = (key, value) => ASSISTANT_SETTINGS.find(item => item.key === key)?.options.find(([option]) => option === value)?.[1] || '';
function box() {
    const settings = getSettings();
    if (!settings.assistant || typeof settings.assistant !== 'object')
        settings.assistant = {};
    const own = settings.assistant;
    if (!Array.isArray(own.tastes))
        own.tastes = [];
    if (!Array.isArray(own.picks))
        own.picks = [];
    if (!own.picksOff || typeof own.picksOff !== 'object')
        own.picksOff = {};
    return own;
}
const same = (a, b) => a === b || a.includes(b) || b.includes(a);
const DISLIKE = new RegExp(sxT("bo_iWSGkM5i9_OATlIK8MabFytcpJxt76v-Hq4Wn-hkq7HM_iRGSA7gA"), "");
function addTastes(list, { wrote = false } = {}) {
    const own = box();
    let added = false;
    for (const item of Array.isArray(list) ? list : []) {
        const text = String(item?.text || '').trim().slice(0, 12);
        if (!text || own.tastes.some(old => same(old.text, text)))
            continue;
        const quote = String(item?.from || '').trim().slice(0, 12);
        const from = wrote ? (DISLIKE.test(text) ? sxT("7GEJJSrd6nGb4ddK") : sxT("7GEJJSrd6neFKT_8")) : quote ? (sxT("6Hnw8H0phn4") + String(quote) + sxT("Xqk")) : sxT("6Hnw8H0ppF8");
        own.tastes.push({ id: `t${Date.now().toString(36)}${own.tastes.length}`, text, from });
        added = true;
    }
    while (own.tastes.length > MOST) {
        const off = own.tastes.findIndex(item => item.off);
        own.tastes.splice(off >= 0 ? off : 0, 1);
    }
    if (added)
        saveDraft('assistant');
}
function notePicks({ length = '', level = '' }) {
    const own = box();
    own.picks = [...own.picks, { length: String(length), level: String(level) }].slice(-KEEP_PICKS);
    saveDraft('assistant');
}
function streak(picks, key) {
    const last = picks.slice(-STREAK).map(item => item?.[key] || '');
    return last.length === STREAK && last.every(value => value && value === last[0]) ? last[0] : '';
}
function habitCards(own) {
    const out = [];
    const length = streak(own.picks, 'length');
    if (length === 'long' || length === 'short')
        out.push({ id: 'h:length', text: length === 'long' ? sxT("m8ZRF5_5Pxa") : sxT("m8ZRF5_5MEC"), from: (sxT("ApQIJmuNXV1HqzoA") + String(length === 'long' ? sxT("cHf") : sxT("Zr9"))), on: !own.picksOff.length });
    const level = streak(own.picks, 'level');
    const name = level && level !== 'off' ? labelOf('adultBodyMode', level) : '';
    if (name)
        out.push({ id: 'h:level', text: (sxT("WH8nXw") + String(name)), from: sxT("YhzQEbbJaUc8ZA05ZNRSYy"), on: !own.picksOff.level });
    return out;
}
function tasteCards() {
    const own = box();
    return [...habitCards(own), ...own.tastes.map(item => ({ id: item.id, text: item.text, from: item.from, on: !item.off }))];
}
function toggleTaste(id, on) {
    const own = box();
    if (id.startsWith('h:'))
        own.picksOff[id.slice(2)] = !on;
    else {
        const item = own.tastes.find(one => one.id === id);
        if (item)
            item.off = !on;
    }
    saveDraft('assistant');
}
function tasteLine() {
    const on = tasteCards().filter(card => card.on).map(card => card.text);
    return on.join(sxT("sF7"));
}
const hasTastes = () => { const own = box(); return own.tastes.length > 0 || own.picks.length > 0; };
function clearTastes() {
    Object.assign(box(), { tastes: [], picks: [], picksOff: {} });
    saveDraft('assistant');
}
const NO_CARD = '_none';
const listeners = new Set();
let controller = null;
const state = { card: { available: false, reason: '', cardKey: '', charName: '', sources: [], bookCount: 0, mark: '' }, record: blankCard(), key: NO_CARD, status: 'idle', kind: '', chars: 0 };
let loadedKey = '';
let pic = { id: '', url: '' };
function getAssistant() {
    return { card: state.card, record: state.record, status: state.status, kind: state.kind, chars: state.chars, handsOff: handsOff() };
}
function watchAssistant(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}
function emit() {
    const snapshot = getAssistant();
    for (const fn of listeners) {
        try {
            fn(snapshot);
        }
        catch { }
    }
}
function changed() {
    saveCard(state.key, state.record);
    emit();
}
function push(entry) {
    const full = { id: newId(), ...entry };
    state.record.log.push(full);
    changed();
    return full;
}
const runner = createRunner({ card: () => state.card, push, changed, spent: () => { state.record.requests += 1; } });
async function openAssistant() {
    const card = await readCard();
    const key = card.cardKey || NO_CARD;
    if (key !== loadedKey && state.status !== 'thinking') {
        const record = await loadCard(key);
        if (state.status !== 'thinking') {
            state.key = key;
            state.record = record;
            loadedKey = key;
        }
    }
    state.card = card;
    emit();
    return getAssistant();
}
async function think(kind, build, image = '') {
    if (state.status === 'thinking')
        throw new Error(sxT("0CTCfB2CINvlrbWjwzmHwtz6f8SSctJGftv"));
    const request = build();
    const own = controller = new AbortController();
    Object.assign(state, { status: 'thinking', kind, chars: 0 });
    state.record.requests += 1;
    emit();
    const send = maxTokens => sendChat({
        system: request.system, user: request.user, maxTokens, signal: own.signal, helper: true, ...(image ? { image } : {}),
        onText(text) { state.chars = text.length; emit(); },
    });
    try {
        return request.parse(await send(request.maxTokens));
    }
    catch (error) {
        if (own.signal.aborted)
            return null;
        throw error;
    }
    finally {
        if (controller === own)
            controller = null;
        Object.assign(state, { status: 'idle', kind: '', chars: 0 });
        emit();
    }
}
function stopThinking() {
    controller?.abort();
}
function newTurn() {
    state.record.requests = 0;
    for (const item of state.record.log)
        if (item.t === 'ask' && item.state === 'open')
            item.state = 'gone';
}
function oops(error, retry = '') {
    push({ t: 'note', kind: 'error', text: errorText(error, sxT("8GCjm7l2KkPcn46o6XR2TdDl")), retry });
}
async function askQuiz() {
    const { card, record } = state;
    newTurn();
    try {
        const quiz = await think('quiz', () => quizRequest({ references: card.available ? card.sources : [], settings: settingsForModel(), asked: record.asked, target: targetNow() }));
        if (!quiz)
            return false;
        if (quiz.digest) {
            record.digest = quiz.digest;
            record.mark = card.mark;
        }
        record.quiz = { opening: quiz.opening, chapters: prepareQuiz(quiz.chapters), answers: {}, preference: '' };
        record.plan = null;
        for (const chapter of quiz.chapters)
            for (const question of chapter.questions)
                if (!question.setting)
                    record.asked.push(question.text);
        push({ t: 'ai', text: quiz.opening || sxT("WqDI89-yGtuRKrOwx1ZgFc0r9boF_4"), quiz: true });
        return true;
    }
    catch (error) {
        oops(error, 'quiz');
        return false;
    }
}
async function swapQuestion(c, q) {
    const { record } = state;
    const old = record.quiz?.chapters[c]?.questions[q];
    if (!old)
        return '';
    try {
        if (!record.digest)
            throw new Error(sxT("aQQ8UWKeHSjceGmItv7gTXG51iHsvqpF9MLMmJbVUlP6ySfTkd0aGH5c52t8WH-u4VYARVG5KDGKCI"));
        const outline = record.quiz.chapters.map(chapter => ({ title: chapter.title, questions: chapter.questions.map(item => item.text) }));
        const next = await think('swap', () => swapRequest({ digest: record.digest, settings: settingsForModel(), quiz: outline, replace: old.text, target: targetNow() }));
        if (!next)
            return '';
        record.quiz.chapters[c].questions[q] = next;
        delete record.quiz.answers[`${c}-${q}`];
        record.asked.push(next.text);
        changed();
        return '';
    }
    catch (error) {
        return errorText(error, sxT("8vT_m5cbW9mlEqAPvdDBL4FXqVf"));
    }
}
function setAnswer(c, q, answer) {
    const quiz = state.record.quiz;
    if (!quiz)
        return;
    if (answer)
        quiz.answers[`${c}-${q}`] = answer;
    else
        delete quiz.answers[`${c}-${q}`];
    saveCard(state.key, state.record);
}
function setPreference(text) {
    if (!state.record.quiz)
        return;
    state.record.quiz.preference = String(text || '').slice(0, 600);
    saveCard(state.key, state.record);
}
const targetNow = () => getSettings().modes.targetMode || 'user';
async function converse(userText, wants, skipId, image = '') {
    const { card, record } = state;
    const fresh = !!record.digest && record.mark === card.mark;
    const material = !card.available ? null : fresh ? { digest: record.digest } : { references: card.sources };
    const plan = wants === 'plan';
    const extras = plan ? {} : chatExtras({ card, record, fresh, userText, skipId, image });
    const reply = await think(plan ? 'plan' : 'chat', () => chatRequest({
        card: material, settings: settingsForModel(), symbol: getSettings()[symbolKey(getSettings().modes)], relations: relationsForModel(card.cardKey),
        result: resultForModel(), handsOff: handsOff(), log: logForModel(record, skipId, plan), user: userText, wants,
        target: targetNow(), count: getSettings().modes.npcCount, ...extras, tastes: true,
    }, knownPeople(card, record.digest)), image);
    if (reply?.digest) {
        record.digest = reply.digest;
        record.mark = card.mark;
    }
    if (reply)
        addTastes(reply.tastes, { wrote: plan });
    if (reply && typeof reply.notes === 'string')
        record.notes = reply.notes;
    if (reply)
        reply.refs = refsLine(extras.related);
    return reply;
}
async function turn(entry, wants) {
    const { record } = state;
    try {
        if (entry.pic && pic.id !== entry.id)
            throw new Error(sxT("Bjy12fp_VITVej1WaI19toZPNsXOn3Yv5f2gJZhYYyJOg_gyIhT1UCRPUjbgBbUi"));
        const reply = await converse(entry.full || entry.text, wants, entry.id, entry.pic ? pic.url : '');
        if (!reply)
            return false;
        if (wants === 'plan') {
            record.notes = '';
            record.plan = { id: newId(), direction: reply.direction, actions: record.quiz ? pinLevel(reply.actions, chosenLevel(record.quiz)) : reply.actions };
            push({ t: 'ai', text: reply.say || sxT("cuG9C7TEtZRbvjw7n5rxhR-ajpzM-inBftv"), direction: reply.direction, planId: record.plan.id });
            return true;
        }
        if (reply.actions.some(action => action.do === 'symbol'))
            record.plan = null;
        const picked = reply.actions.filter(action => action.do === 'tool');
        const who = picked.some(action => skillInfo(action.name)?.on === 'persona') ? (await currentPersona().catch(() => null))?.name || '' : '';
        const tools = picked.map(action => ({ name: action.name, ask: action.ask || '', state: 'open', ...(who && skillInfo(action.name)?.on === 'persona' ? { who } : {}) }));
        if (reply.say || reply.direction || reply.directions.length || reply.choices.length || tools.length)
            push({ t: 'ai', text: reply.say, direction: reply.direction, directions: reply.directions, choices: reply.choices, ...(reply.refs ? { refs: reply.refs } : {}), ...(tools.length ? { tools } : {}) });
        await runner.run(reply.actions.filter(action => action.do !== 'tool'));
        return true;
    }
    catch (error) {
        oops(error, wants === 'plan' ? 'plan' : 'chat');
        return false;
    }
}
function sendMessage(text, { image = '' } = {}) {
    newTurn();
    const entry = push({ t: 'me', text: String(text).trim(), ...(image ? { pic: true } : {}) });
    if (image)
        pic = { id: entry.id, url: image };
    return turn(entry, '');
}
function submitQuiz() {
    const { record } = state;
    dropSkipped(record.quiz);
    const { text, answered } = formatQuizAnswers(record.quiz, record.quiz.answers, record.quiz.preference, tasteLine());
    notePicks({ length: getSettings().modes.outputLengthMode, level: chosenLevel(record.quiz) });
    newTurn();
    record.quiz.submitted = true;
    return turn(push({ t: 'me', text: answered ? (sxT("0JEmEie8S55Kurqa8VhJ64") + String(answered) + sxT("IhmwQbyH")) : sxT("jEWe62vHD1FxiMRzjWsCFbR40jS0zy"), full: text }), 'plan');
}
function retryLast(kind) {
    if (kind === 'quiz')
        return askQuiz();
    const last = [...state.record.log].reverse().find(item => item.t === 'me');
    if (!last)
        return Promise.resolve(false);
    newTurn();
    return turn(last, kind === 'plan' ? 'plan' : '');
}
async function acceptPlan() {
    const plan = state.record.plan;
    if (!plan)
        return;
    state.record.plan = null;
    changed();
    await runner.run([...plan.actions, { do: 'generate' }]);
}
const findEntry = id => state.record.log.find(item => item.id === id);
async function startTool(id, index, api) {
    const tool = findEntry(id)?.tools?.[index];
    if (tool?.state === 'open')
        await runSkill(tool, { api, changed });
}
const answerAsk = (id, yes) => { const entry = findEntry(id); return entry ? runner.answer(entry, yes) : Promise.resolve(); };
const undoEntry = id => { const entry = findEntry(id); return entry ? runner.undo(entry) : Promise.resolve(); };
function toggleHandsOff(on) {
    setHandsOff(on);
    push({ t: 'note', kind: 'ok', text: on ? sxT("ne38E1qVAK-mQwAIonsVRslAR0zIUyyo90QOj-5YZE3feSIKhDduJCtgDDcfB3Ui") : sxT("zaHpSuJnvZW1oPTVJxy3-ludtCJJBit2hJHpyxnKD5s_jonHdX8T7LY5") });
}
function clearChat() {
    stopThinking();
    clearCard(state.key, state.record);
    emit();
}
trackHelper(getAssistant, watchAssistant);
function rereadCard() {
    state.record.digest = null;
    state.record.mark = '';
    push({ t: 'note', kind: 'ok', text: sxT("JUtQyv_rCkmUv7NmuyQwiDwn_Y-VG-Kjftv") });
}
const session = Object.freeze(Object.defineProperty({
    __proto__: null,
    acceptPlan,
    answerAsk,
    askQuiz,
    clearChat,
    getAssistant,
    openAssistant,
    rereadCard,
    retryLast,
    sendMessage,
    setAnswer,
    setPreference,
    startTool,
    stopThinking,
    submitQuiz,
    swapQuestion,
    toggleHandsOff,
    undoEntry,
    watchAssistant
}, Symbol.toStringTag, { value: 'Module' }));
const NUMERALS = [sxT("4L4"), sxT("ML4"), sxT("Ts4"), sxT("DgI"), sxT("3L4"), sxT("hPU"), sxT("404"), sxT("igU")];
function answered(answer) {
    return !!answer && (answer.free === true || !!String(answer.own || '').trim() || (answer.picks || []).length > 0);
}
function progressBar(total, at) {
    return h('div', { class: 'sx-quiz-bar', attrs: { role: 'progressbar', 'aria-valuemin': '1', 'aria-valuemax': String(total), 'aria-valuenow': String(at + 1) } }, Array.from({ length: total }, (_, index) => h('i', { dataset: { on: String(index <= at) } })));
}
function ask(ticks, text) {
    return h('div', { class: 'sx-quiz-ask' }, rabbitSurvey(ticks), h('p', { text }));
}
function paintQuiz(view) {
    const { head, body, foot, quiz, index, busy } = view;
    const list = flatQuestions(quiz);
    const total = list.length + 1;
    const ticks = Math.min(3, Math.floor((index / list.length) * 3));
    const back = iconButton('back', index === 0 ? sxT("2NBadk6F-2f") : sxT("e5BQEUjv"), () => (index === 0 ? view.leave() : view.go(index - 1)), 'sx-back');
    const where = h('div', { class: 'sx-quiz-where' });
    const prevButton = () => {
        if (index === 0)
            return null;
        const prev = h('button', { type: 'button', class: 'sx-btn', text: sxT("e5BQEUjv") });
        prev.addEventListener('click', () => view.go(index - 1));
        return prev;
    };
    head.replaceChildren(back, where, h('span', { class: 'sx-quiz-count', text: `${index + 1} / ${total}` }));
    if (index >= list.length) {
        where.textContent = sxT("ykyHp09zRyn2EhNLU4Tyvn11");
        const cards = tasteCards();
        const tastes = !cards.length ? [] : [h('p', { class: 'sx-quiz-hint', text: sxT("fAdiha1dXQEAj0_RSXuDO93d20Ts42PPK8Ms6cOD") }),
            h('div', { class: 'sx-quiz-options', attrs: { role: 'group', 'aria-label': sxT("Lv4kGH-6Bun58w") } }, cards.map(card => {
                const button = h('button', { type: 'button', class: 'sx-quiz-option', attrs: { 'aria-pressed': String(card.on) } }, h('b', { text: card.text }), h('span', { text: card.from }));
                button.addEventListener('click', () => { toggleTaste(card.id, !card.on); view.repaint(); });
                return button;
            }))];
        const input = h('textarea', { class: 'sx-field', rows: cards.length ? 3 : 5, maxLength: 600, value: quiz.preference || '', placeholder: cards.length ? sxT("pbkqDVOclBNK2Jj_tliKBI") : sxT("21v8t2fmljVpNqeXtxw"), attrs: { 'aria-label': sxT("nKFBFhA5Yo_jOw") } });
        input.addEventListener('input', () => setPreference(input.value));
        const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
        const submit = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("FSgt4w"), disabled: busy });
        submit.addEventListener('click', () => {
            note.textContent = '';
            const problem = view.submit();
            if (problem)
                note.textContent = problem;
        });
        body.replaceChildren(progressBar(total, index), ask(3, sxT("eK93lIVypT8aKiEPLOQcu_TslVuyzy")), ...tastes, input, note);
        foot.replaceChildren(h('div', { class: 'sx-row-btns' }, prevButton(), submit));
        return;
    }
    const { c, q, chapter, question } = list[index];
    const key = `${c}-${q}`;
    where.textContent = (sxT("Yba") + String(NUMERALS[c] || c + 1) + sxT("EG_7SC9Dwe4") + String(chapter.title));
    const current = quiz.answers[key] || {};
    const picks = current.picks || [];
    let writing = view.writing === key || !!String(current.own || '').trim();
    const next = () => view.go(index + 1);
    const save = answer => { setAnswer(c, q, answer); };
    const options = h('div', { class: 'sx-quiz-options', attrs: { role: 'group', 'aria-label': question.text } }, question.options.map(option => {
        const on = picks.includes(option.label);
        const button = h('button', { type: 'button', class: 'sx-quiz-option', attrs: { 'aria-pressed': String(on) } }, h('b', { text: option.label }), option.hint ? h('span', { text: option.hint }) : null);
        button.addEventListener('click', () => {
            view.writing = '';
            if (question.max === 1) {
                save({ picks: [option.label] });
                view.repaint();
                view.later(next);
                return;
            }
            const set = on ? picks.filter(label => label !== option.label) : [...picks, option.label].slice(-question.max);
            save(set.length ? { picks: set } : null);
            view.repaint();
        });
        return button;
    }));
    const free = h('button', { type: 'button', class: 'sx-quiz-ghost', text: sxT("gP7ETw"), attrs: { 'aria-pressed': String(current.free === true) } });
    free.addEventListener('click', () => { view.writing = ''; save({ free: true }); view.repaint(); view.later(next); });
    const own = h('button', { type: 'button', class: 'sx-quiz-ghost', text: sxT("o1Kppv2r"), attrs: { 'aria-pressed': String(writing) } });
    own.addEventListener('click', () => {
        view.writing = writing ? '' : key;
        if (writing)
            save(null);
        view.repaint();
    });
    const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' }, text: view.problem?.key === key ? view.problem.text : '' });
    const swap = h('button', { type: 'button', class: 'sx-quiz-ghost', text: busy ? sxT("yEkwQlWi") : sxT("yESQEUjv"), disabled: busy });
    swap.addEventListener('click', async () => {
        view.writing = '';
        view.problem = null;
        swap.disabled = true;
        swap.textContent = sxT("yEkwQlWi");
        const problem = await swapQuestion(c, q);
        if (problem)
            view.problem = { key, text: problem };
        view.repaint();
    });
    const parts = [progressBar(total, index), ask(ticks, question.text), question.max > 1 ? h('p', { class: 'sx-quiz-hint', text: (sxT("rnN_fPu0we4") + String(question.max) + sxT("v_uaP4")) }) : null, options, h('div', { class: 'sx-quiz-ghosts' }, free, question.setting ? null : own, question.setting ? null : swap)];
    if (writing) {
        const input = h('textarea', { class: 'sx-field', rows: 2, maxLength: 200, value: current.own || '', placeholder: sxT("GwtQBIPZp9Z9XkSDtOQ"), attrs: { 'aria-label': sxT("o1Kppv2r") } });
        input.addEventListener('input', () => { save(input.value.trim() ? { own: input.value } : null); nextButton.textContent = input.value.trim() ? sxT("e-BQEUjv") : sxT("ksnpVw"); });
        parts.push(input);
        if (view.writing === key)
            view.later(() => input.focus(), 30);
    }
    parts.push(note);
    body.replaceChildren(...parts.filter(Boolean));
    const nextButton = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: answered(current) ? sxT("e-BQEUjv") : sxT("ksnpVw") });
    nextButton.addEventListener('click', next);
    foot.replaceChildren(h('div', { class: 'sx-row-btns' }, prevButton(), nextButton));
}
function paintWaiting(view, text) {
    const stop = h('button', { type: 'button', class: 'sx-btn', text: sxT("xZcCBw") });
    stop.addEventListener('click', () => view.stop());
    const away = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("PhzB4w") });
    away.addEventListener('click', () => view.background());
    view.head.replaceChildren(h('div', { class: 'sx-quiz-where', text: sxT("vGV4kLKi3EdJ2QqJfaBBty") }));
    const line = h('p', { class: 'sx-as-live', text, attrs: { role: 'status' } });
    view.body.replaceChildren(ask(3, sxT("_o9k01xC5t9erw")), line);
    view.foot.replaceChildren(h('div', { class: 'sx-row-btns' }, stop, away));
    return line;
}
function paintPlan(view) {
    const { head, body, foot, plan, say, busy } = view;
    head.replaceChildren(iconButton('back', sxT("zRDQ-yhBMft7lw"), () => view.back(), 'sx-back'), h('div', { class: 'sx-quiz-where', text: sxT("cJ12hzJe_iNPUEoA") }));
    body.replaceChildren(ask(3, say || sxT("cuG9C7TEtZRbvjw7n5rxhR-ajpzM-inBftv")), plan.direction ? h('p', { class: 'sx-as-direction', text: plan.direction }) : null, planTable(plan.actions));
    const chat = h('button', { type: 'button', class: 'sx-btn', text: sxT("YB1TBOEa") });
    chat.addEventListener('click', () => view.leave());
    const use = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("tS0vgNupoBk"), disabled: busy });
    use.addEventListener('click', () => view.accept());
    foot.replaceChildren(h('div', { class: 'sx-row-btns' }, chat, use));
}
function imagePicker() {
    let picked = '';
    const file = h('input', { type: 'file', hidden: true, attrs: { accept: 'image/*', 'aria-label': sxT("z7P2ELOo8-GGjzjOS0xYYI") } });
    const button = h('button', { type: 'button', class: 'sx-as-pic', attrs: { 'aria-label': sxT("KSi9njpngA8"), title: sxT("KSi9njpngA8") } }, icon('image'));
    const row = h('div', { class: 'sx-as-picked', hidden: true });
    function paint(problem = '') {
        row.hidden = !picked && !problem;
        if (problem) {
            row.replaceChildren(h('span', { class: 'sx-as-picked-bad', text: problem }));
            return;
        }
        if (!picked) {
            row.replaceChildren();
            return;
        }
        row.replaceChildren(h('img', { src: picked, alt: '' }), h('span', { text: sxT("IfSYn3VROEJ2mwHTyEGlFSmBVia9997rcwm3tw") }), iconButton('close', sxT("pwabfd89_dh28y"), () => { picked = ''; paint(); }));
    }
    button.addEventListener('click', () => file.click());
    file.addEventListener('change', async () => {
        const blob = file.files?.[0];
        file.value = '';
        if (!blob)
            return;
        try {
            picked = await shrinkImage(blob);
            paint();
        }
        catch (error) {
            picked = '';
            paint(errorText(error));
        }
    });
    return { button, file, row, get image() { return picked; }, clear() { picked = ''; paint(); } };
}
const THINKING = { quiz: sxT("yq1QJjZkQBWaHw"), plan: sxT("LncYwwid6neDZ2Lo"), swap: sxT("WuHeDfjv"), chat: sxT("BZqzvI") };
const MAX_TEXT = 2000;
const whoNow = () => { const { modes } = getSettings(); return isNpcMode(modes) ? 'npc' : isCharMode(modes) ? 'char' : 'user'; };
const HINT = { user: sxT("1Hr1vGOXjBYBZkqJlVJP5y"), char: sxT("1Hr1vGOXjBYBZkqJzZsYEI"), npc: sxT("21Bn5Tfmljjl7bSZj1w") };
function hello(card) {
    const who = whoNow();
    if (!card.available)
        return (sxT("CpIzpuRRBLDwnFrJn-URk_68") + String(card.reason) + sxT("2RwgIeJujao0IVuSAWNiS-Zr") + String(HINT[who]) + sxT("4Kk"));
    if (who === 'npc')
        return (sxT("QXOOKjg9") + String(card.charName) + sxT("T4bN8lXaTvj1B6X4oMZlx-dJ0CPRuOEp7Y6shrLbfvFIMzxyi6oUhVkzAJmkDzeazKT6unJ68tnfgPF0jLXjNLv5KN9"));
    if (who === 'char')
        return (sxT("UmgObtjeUeYnD3ZK") + String(card.charName) + sxT("HKwYATVX_H0HuNj2MrMFDKaUeXZJFrY-Gn2iaKFZeOLu4lqvMh_iy2c7qfaYAEpMDomQ9d9_njaeNF-sxHf"));
    if (card.group)
        return (sxT("UmgObtjeUeYnD3ZK") + String(card.charName) + sxT("zLAK_f7mfD2fSrSZxlG") + String(card.group) + sxT("tQjkJTLzCivxevfcbJ4ry35woKclzUJrKH3sv_mqUoVbuzH2h4wgfgeg8dtoGYPs_V9-p4"));
    return (sxT("UmgObtjeUeYnD3ZK") + String(card.charName) + sxT("G7Ls427Z_JfABspUz5fB0KYvI590eaUL7n2J2QfOEoMNKW8jygfMCV5-PRQ3mRkGZgvzgTP0"));
}
function renderAssistantPage(api, { docked = false } = {}) {
    const head = h('header', { class: 'sx-head sx-as-head' });
    const body = h('div', { class: 'sx-body sx-as-body' });
    const foot = h('footer', { class: 'sx-foot' });
    let view = 'chat';
    let quizIndex = 0;
    let writing = '';
    let problem = null;
    let scrolled = -1;
    let shown = '';
    let live = null;
    let jobLive = null;
    let painted = -1;
    let timer = 0;
    let frame = 0;
    let alive = true;
    let ready = false;
    const chips = h('div', { class: 'sx-as-chips' });
    const compose = h('div', { class: 'sx-as-compose' });
    const meta = h('p', { class: 'sx-as-meta' });
    const input = h('textarea', { class: 'sx-field sx-as-input', rows: 1, maxLength: MAX_TEXT, placeholder: sxT("1Hr1vGOXjBYBZkqJlVJP5y"), attrs: { 'aria-label': sxT("ZSSHFaKf3Wf") } });
    const fitInput = () => { input.style.height = 'auto'; input.style.height = `${Math.min(120, input.scrollHeight + 2)}px`; };
    const pick = imagePicker();
    function submitDraft() {
        const text = input.value;
        const image = pick.image;
        if ((!text.trim() && !image) || getAssistant().status === 'thinking')
            return;
        input.value = '';
        fitInput();
        pick.clear();
        send(text.trim() || sxT("M1He8K5mtBEnaI"), image);
    }
    input.addEventListener('input', fitInput);
    input.addEventListener('keydown', event => {
        if (event.key !== 'Enter' || event.shiftKey || event.isComposing || event.keyCode === 229)
            return;
        if (window.matchMedia?.('(pointer: coarse)').matches)
            return;
        event.preventDefault();
        submitDraft();
    });
    const later = (fn, ms = 220) => {
        clearTimeout(timer);
        timer = setTimeout(() => {
            if (alive)
                fn();
        }, ms);
    };
    const show = next => { clearTimeout(timer); view = next; shown = ''; paint(); };
    const liveText = snap => ("" + String(THINKING[snap.kind] || sxT("BZqzvI")) + sxT("afqVz9hR4YrZKlYq") + String(formatCount(snap.chars)) + sxT("v_cnTw"));
    async function startQuiz() {
        if (await askQuiz() && alive) {
            quizIndex = 0;
            show('quiz');
        }
    }
    function send(text, image = '') {
        const clean = String(text || '').trim();
        if (!clean || getAssistant().status === 'thinking')
            return;
        sendMessage(clean, { image });
    }
    const act = {
        send, openQuiz: () => { quizIndex = getAssistant().record.quiz.submitted ? 0 : resumeAt(); show('quiz'); }, acceptPlan: () => acceptPlan(),
        answer: answerAsk, undo: undoEntry, showStage: () => api.showStage(), tool: (id, index) => startTool(id, index, api),
        retry: kind => (kind === 'quiz' ? startQuiz() : retryLast(kind).then(ok => {
            if (ok && kind === 'plan' && alive && getAssistant().record.plan)
                show('plan');
        })),
    };
    function resumeAt() {
        const quiz = getAssistant().record.quiz;
        const list = flatQuestions(quiz);
        const first = list.findIndex(item => !quiz.answers[`${item.c}-${item.q}`]);
        return first < 0 ? list.length : first;
    }
    function openMore() {
        openSheet(sxT("PYdvT4"), close => {
            const reread = h('button', { type: 'button', class: 'sx-btn', text: sxT("DDwaMQLE45v") });
            reread.addEventListener('click', () => { rereadCard(); close(); });
            const clear = h('button', { type: 'button', class: 'sx-btn', text: sxT("7p-u9k6F-2f") });
            clear.addEventListener('click', () => {
                if (tapTwice(clear, sxT("5prpO0i-mkcg_WWZ"))) {
                    clearChat();
                    close();
                }
            });
            const forget = hasTastes() ? h('button', { type: 'button', class: 'sx-btn', text: sxT("AxDRr3-KbDx9X10uPWk") }) : null;
            forget?.addEventListener('click', () => {
                if (tapTwice(forget, sxT("5prpO0i-mkcg_FdW"))) {
                    clearTastes();
                    close();
                }
            });
            return [h('div', { class: 'sx-menu' }, reread, clear, forget)];
        });
    }
    function paintChatHead(snap) {
        const toggle = h('input', { type: 'checkbox', checked: snap.handsOff, attrs: { 'aria-label': sxT("Y8Yjv4") } });
        toggle.addEventListener('change', () => toggleHandsOff(toggle.checked));
        const { card } = snap;
        const sub = !ready ? '' : card.available ? `${card.charName} · ${card.group ? ("" + String(card.group) + sxT("IhDWE__i")) : card.bookCount ? (sxT("4Y-GgqRkwe4") + String(card.bookCount) + sxT("v_uozw")) : sxT("C1xSB1oP")}` : card.reason;
        const target = h('small', { class: 'sx-as-target' }, h('span', { text: targetShort(getSettings().modes) }), h('button', { type: 'button', class: 'sx-as-link', text: sxT("8mm"), on: { click: () => openTargetPicker() } }));
        replace(head, docked ? null : iconButton('back', sxT("KDRIq4"), () => api.go('main'), 'sx-back'), h('div', { class: 'sx-as-title' }, docked ? null : h('h2', { text: sxT("PYdvT4") }), h('small', { text: sub }), target), h('label', { class: 'sx-as-hands' }, h('span', { text: sxT("Y8Yjv4") }), h('span', { class: 'sx-switch' }, toggle, h('span'))), iconButton('more', sxT("QrjHUbrJROZYve5eVZWQmUiwRYnlYSGn"), openMore), docked ? null : iconButton('close', sxT("8YJxKy"), () => api.close()));
    }
    function paintChat(snap) {
        const { record, card } = snap;
        const busy = snap.status === 'thinking';
        const job = getJob();
        paintChatHead(snap);
        const nearBottom = body.scrollHeight - body.scrollTop - body.clientHeight < 120;
        const latestQuiz = [...record.log].reverse().find(item => item.quiz)?.id || '';
        const rows = record.log.map((entry, index) => renderEntry(entry, { record, busy, latestQuiz, isLast: index === record.log.length - 1 && !busy, act }));
        const last = record.log[record.log.length - 1];
        const newest = ready && record.log.length > painted && last && last.t !== 'me' ? rows[rows.length - 1] : null;
        if (ready)
            painted = record.log.length;
        if (!ready)
            rows.length = 0;
        else if (!record.log.length) {
            rows.push(rabbitRow(h('p', { class: 'sx-as-say', text: hello(card) })));
        }
        live = busy ? h('p', { class: 'sx-as-live', text: liveText(snap), attrs: { role: 'status' } }) : null;
        if (live)
            rows.push(rabbitRow(live));
        jobLive = job.status === 'running' ? h('span', { text: (sxT("7Am7h3x-rWh3P-Qu_P4S__bzcjiA24") + String(formatCount(job.text.length)) + sxT("v_cnTw")) }) : null;
        if (jobLive) {
            const see = h('button', { type: 'button', class: 'sx-as-link sx-only-narrow', text: sxT("efHHmFNK") });
            see.addEventListener('click', () => api.showStage());
            rows.push(h('div', { class: 'sx-as-done' }, jobLive, see));
        }
        body.replaceChildren(...rows.filter(Boolean));
        revealNewest(body, newest, nearBottom || busy);
        const unsent = !!record.quiz && !record.quiz.submitted && Object.keys(record.quiz.answers).length > 0;
        const working = busy || job.status === 'running';
        const quick = (working ? [[sxT("PhzB4w"), () => api.close()]] : [
            card.available && ready && whoNow() !== 'npc' ? [record.quiz ? sxT("5p7SJDi-XSQv4oLo") : sxT("L_K0YTNP"), event => {
                    if (!unsent || tapTwice(event.currentTarget, sxT("3UHExUoraeIOnA0l7Fm9uv-JftDIcJRQBU4")))
                        startQuiz();
                }] : null,
            [sxT("eZZObQiyDNthUaBb"), () => send(sxT("eZZObQiyDNthUaBb"))],
            job.output.trim() ? [sxT("ltZObr_72k9ZsS_A"), () => send(sxT("mvk-mzZo-E6wXYhqaRt1Ltq0dU4"))] : null,
        ]).filter(Boolean).map(([label, run]) => {
            const chip = h('button', { type: 'button', class: 'sx-as-chip', text: label });
            chip.addEventListener('click', run);
            return chip;
        });
        const go = busy
            ? h('button', { type: 'button', class: 'sx-as-send', dataset: { stop: 'true' }, attrs: { 'aria-label': sxT("xZcCBw"), title: sxT("xZcCBw") }, on: { click: () => stopThinking() } }, icon('stop'))
            : h('button', { type: 'button', class: 'sx-as-send', attrs: { 'aria-label': sxT("yHo5yI"), title: sxT("yHo5yI") }, on: { click: submitDraft } }, icon('up'));
        chips.replaceChildren(...quick);
        input.placeholder = HINT[whoNow()];
        compose.replaceChildren(pick.button, pick.file, input, go);
        meta.textContent = record.requests ? (sxT("vCO68KculACfzw") + String(record.requests) + sxT("z-LrIG0EQvy")) : '';
        if (chips.parentNode !== foot)
            foot.replaceChildren(chips, pick.row, compose, meta);
        fitInput();
    }
    function paint() {
        frame = 0;
        if (!alive)
            return;
        const snap = getAssistant();
        const { record } = snap;
        if (view === 'quiz' && !record.quiz)
            view = 'chat';
        if (view === 'plan' && !record.plan && snap.kind !== 'plan')
            view = 'chat';
        const last = record.log[record.log.length - 1];
        const key = [ready, view, quizIndex, writing, snap.status, snap.kind, snap.handsOff, record.log.length, last?.id, record.log.filter(item => item.undone).length,
            record.log.filter(item => item.t === 'ask').map(item => item.state).join(), !!record.quiz?.submitted,
            record.log.flatMap(item => item.tools || []).map(tool => `${tool.state}${tool.error || ''}`).join(),
            record.plan?.id, !!record.quiz, record.requests, getJob().status, snap.card.cardKey, snap.card.available, getSettings().modes.targetMode, getSettings().modes.npcCount].join('|');
        if (key === shown) {
            if (live)
                live.textContent = liveText(snap);
            if (jobLive)
                jobLive.textContent = (sxT("7Am7h3x-rWh3P-Qu_P4S__bzcjiA24") + String(formatCount(getJob().text.length)) + sxT("v_cnTw"));
            return;
        }
        shown = key;
        head.dataset.view = view;
        const busy = snap.status === 'thinking';
        if (view === 'quiz' && snap.kind === 'plan') {
            live = paintWaiting({ head, body, foot, stop: stopThinking, background: () => api.close() }, liveText(snap));
            jobLive = null;
            return;
        }
        if (view === 'quiz') {
            live = null;
            jobLive = null;
            paintQuiz({
                head, body, foot, quiz: record.quiz, index: quizIndex, busy, later,
                get writing() { return writing; }, set writing(value) { writing = value; },
                get problem() { return problem; }, set problem(value) { problem = value; },
                go: index => { quizIndex = index; writing = ''; problem = null; show('quiz'); },
                leave: () => show('chat'),
                repaint: () => { shown = ''; paint(); },
                submit() {
                    try {
                        submitQuiz().then(ok => {
                            if (alive)
                                show(ok && getAssistant().record.plan ? 'plan' : 'chat');
                        });
                        return '';
                    }
                    catch (error) {
                        return errorText(error);
                    }
                },
            });
            if (scrolled !== quizIndex) {
                scrolled = quizIndex;
                body.scrollTop = 0;
            }
            return;
        }
        if (view === 'plan' && record.plan) {
            live = null;
            jobLive = null;
            const say = record.log.find(item => item.planId === record.plan.id)?.text;
            paintPlan({ head, body, foot, plan: record.plan, say, busy, back: () => { quizIndex = record.quiz ? flatQuestions(record.quiz).length : 0; show(record.quiz ? 'quiz' : 'chat'); }, leave: () => show('chat'), accept: () => { acceptPlan(); show('chat'); } });
            body.scrollTop = 0;
            return;
        }
        scrolled = -1;
        paintChat(snap);
    }
    const schedule = () => {
        if (!frame)
            frame = setTimeout(paint, 120);
    };
    const unwatch = watchAssistant(schedule);
    const unwatchJob = watchJob(schedule);
    const unwatchTarget = watchTarget(schedule);
    paint();
    openAssistant().then(() => {
        ready = true;
        if (alive) {
            shown = '';
            paint();
        }
    });
    async function quiz(mode) {
        await openAssistant();
        if (!alive)
            return;
        ready = true;
        const snap = getAssistant();
        if (snap.record.quiz && !snap.record.quiz.submitted)
            act.openQuiz();
        else if (mode === 'start' && snap.status !== 'thinking')
            await startQuiz();
        else {
            shown = '';
            paint();
        }
    }
    const node = h('div', { class: 'sx-page', style: { display: 'contents' } }, head, body, foot);
    return { node, quiz, dispose() { alive = false; unwatch(); unwatchJob(); unwatchTarget(); clearTimeout(timer); clearTimeout(frame); } };
}
const page = Object.freeze(Object.defineProperty({
    __proto__: null,
    renderAssistantPage
}, Symbol.toStringTag, { value: 'Module' }));
export { CARD_NOTE as C, PERSONA_WRITE_RULE as P, SUPPLEMENT_LIMITS as S, cleanCard as a, cleanEdit as b, cleanGeneratedContent as c, fitEdit as d, blobDataUrl as e, fitParts as f, apart as g, readCard as h, isPromptExtractionAttempt as i, settingsForModel as j, handsOff as k, loadCard as l, applySupplement as m, cleanCardParts as n, openTargetPicker as o, recentWindow as p, assistantSupplement as q, rabbitRow as r, shrinkImage as s, targetShort as t, runner$1 as u, session as v, page as w };
