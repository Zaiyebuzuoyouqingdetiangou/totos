import { sxT } from "../textTable.js?v=0.67.0";
import { r as readReply, C as CUT_REPLY } from "./ball.js?v=0.67.0";
import { g as cleanEdit } from "./helper.js?v=0.67.0";
import "./idle.js?v=0.67.0";
import "./boot.js?v=0.67.0";
import "./chat.js?v=0.67.0";
import "./panel.js?v=0.67.0";
const CHEAT_LIMITS = Object.freeze({ user: 1000, screens: 4, screen: 8000, vars: 300, varsTotal: 14000, value: 120, messages: 4, message: 4000, rolls: 6, want: 8, word: 40, sets: 12, texts: 6,
    switches: 12, name: 16, note: 40, write: 300, steps: 6, step: 200, paths: 8, persona: 3000, card: 6000, entry: 800, have: 40, lists: 60, listItems: 8, listsTotal: 9000, groups: 12, groupPaths: 60, options: 40, items: 60, item: 40 });
const CHEAT_KINDS = Object.freeze(["keep", "up", "down", "times", "full"]);
const SWITCH_SPEC = (sxT("pUTV24VaeW3RyYxyR6Gq77_WUNGR7c7nWXwDMwE84VBqskoNBp6dpv3m98tgZSTcVQCIwgGRBe5_BOh6XuwYBX7AE_EH4Od_4OMzyL58gZXrAXnvrxFdR5qK2b7R9sV0U9dMC5n3_1Vpmczbgz9uokusO5CeVjHkpYigVbXv7Imc2Z7IpahKkmXpBoN768Ui0by2lLmw9tyK7RO7ql4wdGhYLHGMRVO88hpb7Ol5q_CMkt9In65DHoRmyfZDsc54Nw3ziboos7o03zfoqn8sL9GRH4W2Uue1TLdnjvNjWJVOVf4pFF_DC87MIwaf_xfB6esGQC-I1CMClP81fpEFTwLnymg857SnwRdmBSidJdtCSsqnzxnR_Yt6nZO6GRFgPaC_vXFEzIK6nyUfbjNekpEeql5W_wQaQmv4QoFCrKUUD15J90-AdI4h_GgLQayXVL-FXq3bZYz2CVKcQCmdCprNlof2kZp-XQ3jXsCluj1UGQt4HQ1w0HhmZZkFfKfDR0x-DSN7lH8U4-8zjksVith9OWqU3P_pZ7XWR7peuR4-AW3wiw6j6n7mmU5-1bNj0pKl3MWjcgWHpKtAn-EpADs57gp05vHoaqdjYZMyHaelPB5dPIszUpgTTcizHZXs9y9wdw3bOoxSI7Kl2-5MOZRYgP6eVIhw9J7r3geibOB7q-v98kiD8dm2PuGE0NLybWnIvVixF33Oen07WidGUZV21lp1GG6FMkcX6gG-1te5g_jNaXHSPdP43igEobV4DHNnWKKy_r9Y2NURrT1Txu1pJ8Wy0iUgpgZvPXBHc3hwtbKsCpRxt7LXlEbN8eM2UK2znLO0HUFP1GP2sdgvODHRlhhQ4_vCQ86M7EottA45Sz4h3MFEg1w70QJs3ur5JPnCE0l4TF-fmaaWDrCaTWMKSuVIcwdW-C4ytQ8PCZ_0eEbWimk5Rmj0d6nFT3TlaZs8bIx_l2Vi9xFqaPEnZvfxwn6Z6bkHAppwbc8XB-rM7REyhWMO_Y7F1dPVP7ookZ4YNI_xbpcneSjeUGIW6_JJNzZ-pLa2C1O3ZOr2YXTzBJTedggOyAV2hBHbGhttKMeSuj7HVqAS9bZmA--G1P30RlpZWV7baxIWeyE68mrfTY_BzTrwOx27cOcTW4EwO09IO7iz8O4gGvVhqWDZeznB6B6rm18TNrsS6kZnCyxIu9WBt4ehACSasYTh4Nx3Kqzv1rrT2UGwTyqZEHIvOgaES3Fgv9mpUanRtLjr6Crr9iY95JrmnJV0EWNXN321i6HxpaaM1_S9lRwp85RgJZoD4F7wlBGZ7PeEDM2sfYM_ElTPdKvWmGRtm1cxchG3l77qrZph5GArhAJ6-ogyx1LgWbuJz4DkIQO1QgZGzE_BK97RPkOYqT70iRxseiD1HCjZslhNLc8weEvvw_YRhKgGH9eZV9AsxCw5oAxquFpAMGLyJ_zQu6U8RdKUpHXzvhWgd7rXFtCdQEEE1g0mmbBp-dqOLdMSRoGOhoh7IPa"));
const SYSTEM = (sxT("mCEqqOiXqN0l0k5jlwrZoMeP9aJ3VZHqHI6Ixokq-gSENo_kmf1o_CQRHFsJC7NfhOg-qt-pamjPaBpZ57bVfsFILkRypFVacm1zhkLrqTUuwtX2p470PfFTgvDKNvvIXo9cdCswy1UfzQR7SLcPh8JvC6xn-TifRQgexuK15FvIOxfhvrhQ-EeRdXwxvou85oJZ2yoSJNmUVz8T7PLW_6AkW11aL71bzX6WEFs1DmTBaem8DPFNsWx0EuROOp-hLlNCRgQpoNXkFzrs2Hye2b7U8mSExQu7shmgpvfiHLnlwcq3Vbsl2kq1T9H9odG3U7l_eGAJQERnJ6RU8FVIlZBf8wnDN_ppGqDWWbVZaYab5kR2TjRtiYxLbC0Lu_LRsRJANHd1y2IkyjUTMTe2b6WqvCFUptQYLkcOk223ZYC9q4TBWnd0-EY96TWv0svV3uu_QS_9mpPejxjX19__WHm0OcEi_1-OwaMGSZHAd4sZ8F59L3_iQymBKH8D3uoCtlSEGLxSB51bDH0jAY4Efnuk9MPdKoqQmqpPUrWeMTXGaQ7jJiALEjdcjwMOovEnCF5SMidJ8eXdyhzwHsYg55-ToxQelr5rGjqt6DMTSbuLWxzggDq5BnOxt8ZFJPb9l8jrFcRcrqVIGbX0Y0SNj2iasjCJ5laRCjnDpoppwLbwEhlibSLJIHxIVwuD5WrZAtTVyQQy7pk2H9FFFp2X__-TNfP08b3BsRxWDDjbKpzBoNr2Ro7BgifSyDX92uf2Cd7DFecdBgvvzLM2Pc1NCoULX0XFdLcxZSezitBMhpYNIeQqXz8nXhG_MpKAJzQ7qTk2QiDx7aqJ3xcMeEzg686RYnS5zq5pBJODq35ZlpglV7OKOLdKcNn8-7YyFnZIPKz8S0v39ujVWAgRHbj7zKyqW3ksBfSxxCwDmw3Ib_2CeW10Vjk7AbbS66RND_RJB65XvXe_XzmrIYlu2P7W6xfr6cF9U4IM9WPZsy3LrPNUYwAZbjt8AMAJf1ktVoIuDYMG_MnWmPdH0C9tDxfj_r5FMYig6rkK-bk3R5JFx5zVOwv29nv8BxKCzRO79ZM50Yny6CDYSuSZBSYYvs7vetxumrN6cgvNQc8l6ub8XOXgAKB7F5_rjZxoEgCHHJfC9FPSjuOCJMQlcDRkk1eO3NOjFghtmDB0zkz5oua2nkMF6BolxVytqfkO4RZRLP1D1ZEEuaF5mi4OnUR1RhnJfgt7LHSbo5Wrm4ATjVLpNBNuFzkxtXt9V5SC3i1PH5U-4yzeX-2zi33OfHmB9z9MSd4O3r9KnoS0N0cT3RH61vuwHA4fqgTGETYM-zOy-EmKanXIDnhN9U4MlVsN5ok3IShCMWC2CCo6HTr8Ca0I5itLN05DkIT4f0u1xL_K1cvHdihrImy_tj5sDj85DtLnepPGXLE1QAA5AImLKGlIvsjWzsaf-D3fLl0JZ3ZF9ilTcXI9BnrO0elyyLw531V46Eh3skAVK1xa7G8N6JhToXzOoP9vEL1jdftZelu7EIGAtFQl_K_MnUHtd56ybUiw01Ielg4EYefO3Pog1dvW395hDM1SG5BGbmHrNdj-z-mnZuSnaeUalrFWp-4kx8rZI_f0BiAIXFuYz0xfmH1biq7F6JtjDK-SW3h0djz_Bj2lw2axE00tbsrXQSA5Xfnem8K8MNUwu6LyDuX62JZnPQgBOuLkyf9yUCMBfc9-XvPzqEZ24cvfsfYzd3q_i1iNwbx6SZkGqJ9hZgRkGKkFZj_vOxBHT6WYHttGUWjVBTI1aSx1nU7NSGkwMXfH1szEPKAuy3r5pUo-FJ4qKxcSXxnA2DC8VdPOc7MUTbcTPgrR3kvtetF-iL6PQO-yCmqzPDupGazzQbS0blpphvU9XthiKwJSFY-JRD9GtlaccNvYLsktu3XsSfqC3w1gcjyaWPeLz0nwERMrpeLowxniJaVikZIatN56-JEhwyyMGws1XAfOpFRY50yJVyWz8HWmbIdC8B6Wq8XVPLpBvC9_GjW4v9NffDkC1GSgqWjfTtX2WpJGbO3hO0Y1UBXW-Xq7fN5xKWBv_CYZwGcW8x0wX3rLVHHopXmFcQgcyFyJAU7u44W0ZweqSMJtFpelBscRdUURW_ayiAByHRLcX56FshioY2mQOM7RugJyMld-QsfrMXPaO-sTskrCyMUdsuKE2PPt7W1qFZhpEcrpWUH2xW9YYXyhfgjknwLTUSutrPq-q0_AveYoASM11-F0Uyy7VTpDbJA3FAZr4h-8yGMdS7g0K4E0IvL2ZfWS5H-ra9sDGXT4-GHocZE5yXevZMadbKZI78r9P0RNtA7DcTyc6dm6ndoZ-7XoQJH3t2dn-sySoX4") + String(SWITCH_SPEC) + sxT("fNQIiXIN3yj3tGyoy221O09ZKgdQHKmE69yDVFbvSlmhW6b2nvcXH8ERC45ro80WX4CjHK2ACB6DRsUrUC3CLWHRG8g2KXJdV9bqMWXD3cXQJ1m55wxBQa7fGz2X6lKFAagwYEV7s1mQA_JoFtzskj2x7DI13hH7C_MGLTbiO6ww_IE3NoFvP7xUFF8e35sg7zxwLc7yHOIjn-pbbqmK539rBBjKXRqUJhSQnlZsnOAVi03Z7eEJAw7S7K4YkRYMb2dNGehUNho55-7TJIlATqtNifFsoI0A1mhhSzoOm_KaeEyke8lPVTYl_dhXekrfRpuBDtcEtkR_4ZKT8QKS22Wt54w5ZB29FVFZJGetIW5x170IluK310gn4xG0NQbYnt9iNUEOELUvk7qizyEMS2gJl_2GiAboeZg9txhNyBiEQLs8DUanXvcBpwIfM-EKQj4Z6jffgg4_qPrcv0Wk8ehc48kuBW_ypexBU7X6xw8944l4hbz3ElqFaStB9jeVNpYEcZxN73wwDYkzy_2hmjs3GdB3dl1Kq1vrMi24qqRHjeC8sk1TyKhuUfG-NKLHpAJ80wbrwvW8AuqXEQEyobQPSYfX4D41Qt8V1kYhBkJxmUklbevcarD4z63minNxum4GXHR8iXW9d36x7ScYitOMNVJJ8C-yqgyFfNIiTDYhflUTYCXL9pp7mN2ygWrob9AP3vAYDuJSOJo4t_JuelFR-_hb14ZOotIr1i1QY5zLdABN5BMjqeO7PgVC5WP87XVEjSICWipimfCjULUaNRz96GBsb7uJyw-yX26jhUlHI1bM4kOXrern1NE1Fj0tYGSo04xyxcvh_KLZNSaSZB8l9KKBSjcDwG1SLHLiCsXbf1bWGODbyb_hKO_nN_mq42Nb3rttVImTo9cavWFz6ZTDB4EReZYKSIl8lrJcbY9sMVx2LA4lGMBikS3SX9arAa13fjD9whFig1HPjBg0mCvo62PdZC7y2NQrrHCIHDKQyQAIVpNyDzVBUytXIKOcTbQ2Vco6R0e8uRZD8uQXOMMA6qJSieKtva5TTZsFHtwXHzwecWMpg6GAgrn6RiYCQjd1JxksmdN3zRqijL1-DqIm"));
const IDEA_RULE = (sxT("mnMQJaumRTKZfDpLGnZRk2GVdUU9M9tH6YCMkWlXTUC3YTen41Pt-fo-PlKAp21qaPI_CrSTXfZ70VI9WhSYQeLKtfHHbm9QZOmYPZ0qCkW9eET0plaGX1JU4bkHZRg-_SEICcxwe7U0vvd814yzL6h_zQzArNLDt38GMukP3ccexBeoC1KuVXYAWmjz44nQBS8jqRq4lwNx5ey4GK8KWcVrFiGXkIdtAMhNS_iJ__iUL2kssuL1d_D129h7IwAqJP3bPwQ98_sHiWA1g3KPUnnzPs858mBhXet9nbcw8sc1CtlBmU5VpRzdfJEHX6fsmcyL2TdKbp8EepvKnFTD5nSiOIHUciWDDn-l1E_M5Jw5U-FVgS5WX9bpQKFtdtrndKdqMCXXq5lnAGM1Tr5kqwbQLjptueoea1dnSrQ-z_CjT0rVoRkO0kfJ1ZYEo0GPZIT6OvJR1DtIdNaLRj9NgJYA7tWCFOHmPpekqT7L"));
const IDEA_GIVEN = sxT("jkyL4V84CvFt75cjtwHkhHVwd-d6CPSbT2N7FNd2m4mBWmCVSAxZ4PfQsdVS15bwXBOEoYI2ZOrgBuWsGTfuRQ8Pg2PWzhMKBBvAM5fASiMIiqoQBRgzNN8k_lq_D6hCQ9HCcW8bF7JQ3lreyM0gRpr5wMNJo3qhwkDxXLj2EFOkYmVPS8DantkTbAWWNhJIXFFgYHeiXwpFFX8rNNTXIXqOcqz4VsXO2x7XAE-o2SB1Z0tsCGRltF0DbiC1HYJ_s3JuOMXXphmpLWUBuEXTxmHR7vW_KiAy7nHOHgZ6ty5qV1f8aki985LC44jEaDr0");
const IDEA_JSON = `{"name":"…","note":"…","kind":"up","paths":["…"],"value":null,"times":null,"top":null},{"name":"…","note":"…","kind":"story","write":"…"},{"name":"…","note":"…","kind":"story","steps":["…","…","…"]}`;
const IDEAS = (sxT("kH78p2xHEXWCyix0ILT-kNsQ-wzJ4Q9LJgdXdyH5FihdTqDzr5RcXY4747e97cyHyN69R7PhhdlvqCEYrVRvScRS4x2xSHJH2neJGz6xg3rMYk1PlBe3P9EK1ACsV1HKEOBfAENdyMS6J6DRIZO_DbsCv35mDjC_98weizTJ07fAAkbQVAw9BVXLnAIEdpGFKkTBNY-KHcyuuNF-YJBU7A4GdPTzAQNcvF09KYbpM4JLfRBh3exibI") + String(IDEA_GIVEN) + sxT("GkDTdb5a") + String(IDEA_RULE) + "\n\n" + String(SWITCH_SPEC) + sxT("iZE5SILlZmYhKUDIAWGg-9haI_B1jkHmFIc_BzRmeb08gMdSHp7dRtINfcP9lE6s_u7mGqI99CITxJUckkrEVB4n9xkR7lHFNiXMonok") + String(IDEA_JSON) + "]}");
const SCAN = (sxT("Z-xeFU_ZX9OQyL6KJE65AGSla2BIUViVHdoaygfmBERuVNqUnVziJF-_ogkWMa_jHDKdpYZ-lFyNCx7uLOQEUv-dQlY3FNlSBYGIFd-Z9YDiqszp_9i8Bhd5HT0qB0wAI2I46LGByVtiRjQEClymskQn1oy1OzQzj7yLpFpketor6dIePy6occyUCYK-B-8QFsxt6Llk5KSpLdnhJa1i4U8vLO2_D_DmkPoZbgeGnZjM2hcGoiLCWJJdzPaRi3ERNvwySR_a34oHYc4ghupQjYjz6TJUlK7NyFd4OR8c1yw_7Tup7Dm") + String(IDEA_GIVEN) + sxT("ub3rghq8lfaQA2xnKAIvU-nbDk1NKhgKGiY3--qiHi5fHVuQXuPHRpMAp5unHYLdd3gGv4XnIH-2JW3n1jVADVLE-pizvxTklWR9AimVO3-RtPwlAKJMOAUUqWqzlQ_llXMvTaDKWkGPsDY2uiyq9z83KtoQztyuBSRfodQURDUGV7WdloqkYqgCWo9FhG2Ts3Fgo7NyDWuIZgTGfHIBb3tqZn9xNqoo6aGI9e5RJLARXFSFrmdYBqx-Px1W4xYtr0IKL8fsLC8m_tb3X0ePZpNdtvwu0oc0smvW1IX9FcrQfIXyTeRaWVTlirxWKb83mFWMxK82HzRFN7T9l9etugMErbr_kmFaVB6oVESk") + String(IDEA_RULE) + "\n" + String(SWITCH_SPEC) + sxT("sX426m1ZFPAS-uc4Wd4ymjbJ8piAZ0G1p4oT7zrxanbSsg9PWEih0AAzwIkyC06Kvqe_lC-Ql7l5F4nYEmtN4qCiCPesaqKgeMhxMXJ-5ir_yclZCwutR3cNIZyaQ4LhMoPJOfpdVmA263apN9TiuHXe1vYEthBYlR_IcsRPTRFk50RX2tNbgFexgAGytOdLNIdEg64jVGsStZd2EeImTjL-fL-ICrLafczMB4EYeNWivq9EX1CUTzJTveATUMJkoFzHQliv30usoLmA3mY9JWpdGN8duk3Wl0DpxAEcEleWveNY-zMqnYa9aVD3wwrr8oUp5zDeZrtpQtXOl8VtXeYpV-4WmFVeuHSbZsdIiDlgZBUrfbMHT2B7Uq-QcwgnNjEvCB8NqMlXYlEg_SiMalk5Qwbfyb_ME9Cq5s2dWI2XENr7kb3QV-D_tBWUfsFm3AG2PtgqyOQMvlcy4Mh8syECKCwhd_f6hKqmFfX9GUa14HS644EhjVgWZqp5uO2-J8I3svaQBFqaYndx4OZNZcK7zb5dRpvc3hINju0Dykb8L4V8xYtVHZL3ufXzvV2ORdv2Ya-FJUWjf89NPTr85AjT2d-ynfGmfykUL3S-mzMrqxYG4-dB5ujxKUFBmr68u62Sakz0waVuc_ancFwf8EenmldT3qb_Ucbao9bz7ZEXQeT51WMqbqLyEypyqkQyJWDMRrXxQyvSm3ce7GhMtTAwpOYBNpfygtxJlEhQp4x9MICvvebI1GTaiTp34oy9ia2tS6QqIVazNjaBzlD7Dyq9XLCEEu3LWR6HTt6T9iDAQdd5o9hqT4L_FDAevOp9tJ-9IudxtHCwcltZ7W6j4T76LaaRxTG-1vExu5Cv1-zNtHrgsdwQX2GLDx2XoulFG72Mm9RZp-c3ZBTa-GvOMh2LHZd89J8cDQFhPPDPFGXroZvu14n3jWVn4nFocPTMJ-lbL3tD2InRZ9RW-gfJ2-B0OnNXyEJrZy0H3S0InnQSjPSNtVOs0JqbNhamxnUy8z0t7NCB2UpZTWGeAJqDi8nFHDwlZNiJgzzIuZWZKxJR5fUZpsVc6V2g0q23CF6SynlnvsgQ-5Eg8bF__2errPRFs4ia0G6kUqhdWCqgZLr8HATxP9-kd9vATA5774") + String(IDEA_JSON) + "],\"groups\":[{\"name\":\"\u2026\",\"paths\":[\"\u2026\"]}],\"quiet\":[\"\u2026\"],\"options\":[{\"path\":\"\u2026\",\"list\":\"L3\",\"many\":true},{\"path\":\"\u2026\",\"items\":[\"\u2026\"],\"many\":false}]}");
const clip = (value, max) => String(value ?? "").slice(0, max);
const list = value => (Array.isArray(value) ? value : []);
function cleanVars(vars) {
    const kept = [];
    let total = 0;
    for (const item of list(vars)) {
        if (!item?.path)
            continue;
        const value = typeof item.value === "string" ? clip(item.value, CHEAT_LIMITS.value) : item.value;
        const size = String(item.path).length + JSON.stringify(value ?? "").length;
        if (kept.length >= CHEAT_LIMITS.vars || total + size > CHEAT_LIMITS.varsTotal)
            break;
        total += size;
        kept.push({ path: String(item.path), value });
    }
    return kept;
}
const cleanMessages = messages => list(messages).filter(item => item?.id && String(item.text ?? "").trim()).slice(-CHEAT_LIMITS.messages).map(item => ({ id: String(item.id), who: item.who === "user" ? "user" : "char", text: clip(item.text, CHEAT_LIMITS.message) }));
const cleanHave = have => [...new Set(list(have).map(name => clip(String(name ?? "").trim(), CHEAT_LIMITS.name)).filter(Boolean))].slice(0, CHEAT_LIMITS.have);
function cleanCard(card, room) {
    if (!card?.name && !card?.description)
        return null;
    const description = clip(String(card.description ?? "").trim(), room);
    let left = room - description.length;
    const entries = [];
    for (const entry of list(card.entries)) {
        const text = clip(String(entry?.text ?? "").trim(), CHEAT_LIMITS.entry);
        if (!text)
            continue;
        if (text.length > left)
            break;
        left -= text.length;
        entries.push({ title: clip(entry.title, 60), text });
    }
    return { name: String(card.name ?? ""), ...(description ? { description } : {}), ...(entries.length ? { entries } : {}) };
}
const cleanPersona = (persona, room) => (String(persona?.text ?? "").trim() ? { name: String(persona.name ?? ""), text: clip(String(persona.text).trim(), room) } : null);
const pack = parts => JSON.stringify(Object.fromEntries(Object.entries(parts).filter(([, value]) => (Array.isArray(value) ? value.length : value))));
function buildCheatRequest({ user, screens = [], vars = [], messages = [], fresh = false, persona = null, card = null, have = [] }) {
    const said = clip(String(user ?? "").trim(), CHEAT_LIMITS.user);
    if (!said)
        throw new Error(sxT("C4YC5RIi3neIzpNXhmG"));
    const shown = list(screens).filter(item => item?.id && String(item.text ?? "").trim()).slice(0, CHEAT_LIMITS.screens).map(item => ({ id: String(item.id), text: clip(item.text, CHEAT_LIMITS.screen) }));
    const kept = cleanVars(vars);
    const chats = cleanMessages(messages);
    if (!shown.length && !kept.length && !chats.length)
        throw new Error(sxT("E_0EXgBCfZdODsM92y6brBQD5t7RXBChAsKp2TiWjbwnwY_e8yaxIz7-qFdQYA4EGsbcVDqJtU4wlknDTiL5ORnTy65lz6V2Wzf"));
    return { systemPrompt: SYSTEM, userPrompt: pack({ screens: shown, vars: kept, messages: chats, fresh: !!fresh, persona: cleanPersona(persona, 1200), card: cleanCard(card, 1500), have: cleanHave(have), user: said }) };
}
function buildCheatIdeas({ persona = null, card = null, vars = [], messages = [], have = [] }) {
    const who = cleanPersona(persona, CHEAT_LIMITS.persona);
    const about = cleanCard(card, CHEAT_LIMITS.card);
    const chats = cleanMessages(messages);
    if (!about && !chats.length)
        throw new Error(sxT("UdxGJAySqk5H5_DRPKlyBh0kp5wsP7f6at2vJlU3"));
    return { systemPrompt: IDEAS, userPrompt: pack({ persona: who, card: about, vars: cleanVars(vars), messages: chats, have: cleanHave(have) }) };
}
function cleanLists(lists) {
    const kept = [];
    let total = 0;
    for (const item of list(lists)) {
        const one = { id: String(item?.id ?? ""), name: clip(item?.name, 60), near: clip(item?.near, 80), items: list(item?.items).slice(0, CHEAT_LIMITS.listItems).map(text => clip(text, 24)), count: list(item?.items).length };
        const size = JSON.stringify(one).length;
        if (!one.id || !one.count || kept.length >= CHEAT_LIMITS.lists || total + size > CHEAT_LIMITS.listsTotal)
            continue;
        total += size;
        kept.push(one);
    }
    return kept;
}
function buildCheatScan({ persona = null, card = null, vars = [], messages = [], have = [], lists = [], known = [] }) {
    const about = cleanCard(card, CHEAT_LIMITS.card);
    const chats = cleanMessages(messages);
    const kept = cleanVars(vars);
    if (!about && !chats.length && !kept.length)
        throw new Error(sxT("UdxGJAySqk5H5_DRPKlyBh0kp5wsP7f6atKmCgU3"));
    return { systemPrompt: SCAN, userPrompt: pack({ persona: cleanPersona(persona, CHEAT_LIMITS.persona), card: about, vars: kept, messages: chats, have: cleanHave(have), ...(kept.length ? { known: list(known).map(path => clip(path, 80)).slice(0, CHEAT_LIMITS.vars), lists: cleanLists(lists) } : {}) }) };
}
function cleanRoll(item) {
    const button = clip(String(item?.button ?? "").replace(/[[\]\s]/g, ""), 20);
    const want = [...new Set(list(typeof item?.want === "string" ? [item.want] : item?.want).map(word => clip(String(word ?? "").trim(), CHEAT_LIMITS.word)).filter(Boolean))].slice(0, CHEAT_LIMITS.want);
    const least = item?.at_least === null || item?.at_least === undefined || item?.at_least === "" ? NaN : Number(item.at_least);
    if (!button || (!want.length && !Number.isFinite(least)))
        return null;
    return { button, name: clip(String(item?.name ?? "").trim(), 20) || sxT("uXNQEDNU"), want, atLeast: Number.isFinite(least) ? least : null };
}
const plain = value => ["string", "number", "boolean"].includes(typeof value);
function cleanValue(value, deep = 2) {
    if (plain(value))
        return typeof value === "string" ? clip(value, 2000) : value;
    if (Array.isArray(value))
        return value.filter(plain);
    if (!value || typeof value !== "object" || !deep)
        return undefined;
    const pairs = Object.entries(value).map(([key, item]) => [key, cleanValue(item, deep - 1)]).filter(([key, item]) => item !== undefined && !key.startsWith("$") && key !== "__proto__").slice(0, 20);
    return pairs.length ? Object.fromEntries(pairs) : undefined;
}
function cleanSet(item) {
    const path = String(item?.path ?? "").trim();
    const value = cleanValue(item?.value);
    return path && value !== undefined ? { path, value } : null;
}
const cleanSteps = steps => { const kept = list(steps).filter(plain).map(text => clip(String(text).replace(/\s+/g, " ").trim(), CHEAT_LIMITS.step)).filter(Boolean).slice(0, CHEAT_LIMITS.steps); return kept.length >= 2 ? kept : []; };
function cleanSwitch(item) {
    const name = clip(String(item?.name ?? "").trim(), CHEAT_LIMITS.name);
    const note = clip(String(item?.note ?? "").trim(), CHEAT_LIMITS.note);
    const kind = String(item?.kind ?? "").trim();
    if (!name)
        return null;
    if (kind === "story") {
        const steps = cleanSteps(item?.steps);
        if (steps.length)
            return { name, note, kind, write: steps[0], steps };
        const write = clip(String(item?.write || list(item?.steps)[0] || "").trim(), CHEAT_LIMITS.write);
        return write ? { name, note, kind, write } : null;
    }
    const paths = [...new Set(list(typeof item?.paths === "string" ? [item.paths] : item?.paths).map(path => String(path ?? "").trim()).filter(Boolean))].slice(0, CHEAT_LIMITS.paths);
    if (!CHEAT_KINDS.includes(kind) || !paths.length)
        return null;
    const times = Number(item?.times);
    if (kind === "times" && !(times > 1 && times <= 100))
        return null;
    const value = Array.isArray(item?.value) ? item.value.filter(plain) : item?.value;
    const top = String(item?.top ?? "").trim();
    return { name, note, kind, paths, ...((kind === "keep" || kind === "down") && (plain(value) || Array.isArray(value)) ? { value } : {}), ...(kind === "times" ? { times } : {}), ...(kind === "full" && top ? { top } : {}) };
}
function cleanSwitches(items) {
    const kept = [];
    for (const item of list(items).map(cleanSwitch))
        if (item && kept.length < CHEAT_LIMITS.switches && !kept.some(other => other.name === item.name))
            kept.push(item);
    return kept;
}
function parseCheatReply(raw, messageIds = []) {
    const source = String(raw ?? "").trim();
    if (!source)
        throw new Error(sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
    const got = readReply(source);
    if ("prose" in got) {
        if (!got.prose)
            throw new Error(sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
        return { say: got.prose.slice(0, 4000), rolls: [], sets: [], texts: [], switches: [], cut: false };
    }
    if (!got.data)
        throw new Error(CUT_REPLY);
    const data = got.data;
    const rolls = list(data.rolls).map(cleanRoll).filter(Boolean).slice(0, CHEAT_LIMITS.rolls);
    const sets = [];
    for (const item of list(data.sets).map(cleanSet))
        if (item && sets.length < CHEAT_LIMITS.sets && !sets.some(other => other.path === item.path))
            sets.push(item);
    const texts = list(data.texts).map(item => {
        const edit = cleanEdit({ part: item?.message, before: item?.before, after: item?.after }, messageIds);
        return edit ? { message: edit.part, before: edit.before, after: edit.after } : null;
    }).filter(Boolean).slice(0, CHEAT_LIMITS.texts);
    const switches = cleanSwitches(data.switches);
    const say = clip(String(data.say ?? "").trim(), 4000);
    if (got.cut && !say && !rolls.length && !sets.length && !texts.length && !switches.length)
        throw new Error(CUT_REPLY);
    return { say, rolls, sets, texts, switches, cut: !!got.cut };
}
function parseCheatIdeas(raw) {
    const source = String(raw ?? "").trim();
    if (!source)
        throw new Error(sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
    const got = readReply(source);
    if ("prose" in got)
        throw new Error(got.prose ? got.prose.slice(0, 300) : sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
    if (!got.data)
        throw new Error(CUT_REPLY);
    const switches = cleanSwitches(Array.isArray(got.data) ? got.data : got.data.switches);
    if (!switches.length)
        throw new Error(got.cut ? CUT_REPLY : sxT("81eihbmtEN7KUlr2fK8_1pyuPQ4sPPlrwhquhgU3"));
    return { switches, cut: !!got.cut };
}
const names = (items, max, length) => [...new Set(list(items).filter(plain).map(item => clip(String(item).trim(), length)).filter(Boolean))].slice(0, max);
function parseCheatScan(raw) {
    const source = String(raw ?? "").trim();
    if (!source)
        throw new Error(sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
    const got = readReply(source);
    if ("prose" in got)
        throw new Error(got.prose ? got.prose.slice(0, 300) : sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
    if (!got.data)
        throw new Error(CUT_REPLY);
    const data = got.data;
    const switches = cleanSwitches(data.switches);
    const groups = [];
    for (const item of list(data.groups)) {
        const name = clip(String(item?.name ?? "").trim(), 10);
        const paths = names(item?.paths, CHEAT_LIMITS.groupPaths, 120);
        const same = groups.find(group => group.name === name);
        if (!name || !paths.length)
            continue;
        if (same)
            same.paths = [...new Set([...same.paths, ...paths])];
        else if (groups.length < CHEAT_LIMITS.groups)
            groups.push({ name, paths });
    }
    const options = [];
    for (const item of list(data.options)) {
        const path = clip(String(item?.path ?? "").trim(), 120);
        const own = names(item?.items, CHEAT_LIMITS.items, CHEAT_LIMITS.item);
        const from = names(String(list(item?.list).length ? item.list.join(" ") : item?.list ?? "").split(/[^A-Za-z0-9]+/), 6, 10);
        if (!path || (!from.length && own.length < 2) || options.some(other => other.path === path) || options.length >= CHEAT_LIMITS.options)
            continue;
        options.push({ path, lists: from, items: own, many: item?.many === true });
    }
    if (!switches.length && !groups.length && !options.length)
        throw new Error(got.cut ? CUT_REPLY : sxT("yKO3bsLg6hcgTMDCd0KlROY1YlSScYKzftv"));
    return { switches, groups, quiet: names(data.quiet, CHEAT_LIMITS.vars, 120), options, cut: !!got.cut };
}
export { CHEAT_KINDS, CHEAT_LIMITS, buildCheatIdeas, buildCheatRequest, buildCheatScan, cleanSteps, cleanSwitch, parseCheatIdeas, parseCheatReply, parseCheatScan };
