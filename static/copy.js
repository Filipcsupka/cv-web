import { en } from "./data";
import { sk } from "./data.sk";

export const siteOrigin = "https://filipcsupka.online";

export const pages = {
  sk: {
    path: "/",
    locale: "sk_SK",
    title: "DevOps s. r. o. | SIEM, Kubernetes a kybernetická bezpečnosť",
    description: "DevOps s. r. o. implementuje SIEM pre grant KCCKB, zabezpečuje monitoring a prevádzku OpenShift a Kubernetes, hardening a bezpečnostné posúdenia.",
    keywords: "DevOps, SIEM, KCCKB, kybernetická bezpečnosť, bezpečnostný monitoring, Kubernetes, OpenShift, GitOps, Argo CD, Terraform, platformové inžinierstvo",
    data: sk,
  },
  en: {
    path: "/en/",
    locale: "en_US",
    title: "DevOps s. r. o. | SIEM, Kubernetes and cybersecurity services",
    description: "DevOps s. r. o. provides SIEM implementation for the KCCKB grant, managed security monitoring, OpenShift and Kubernetes operations, hardening and security assessments.",
    keywords: "DevOps, SRE, Kubernetes, OpenShift, ArgoCD, GitOps, Terraform, Platform Engineer, SIEM, KCCKB, cybersecurity, security monitoring",
    data: en,
  },
};
