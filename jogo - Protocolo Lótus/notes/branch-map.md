# Mapa de Estados e Ramificações — Protocolo Lótus v2

## Variáveis de Estado

| Chave | Onde é definida | Onde é lida |
|---|---|---|
| `caio_state` | N01_Pedido [A], N01_Pedido [B], N01_Pedido [C], N05_VozDeElena [A], N10_Interrogatorio [C], N12_PulsoEMP [A], N12_PulsoEMP [C], N13_QuartoDeMira [A], N16_ClinicaAcougueiros [C], N17_BarNeon [B], N20_CapturaBeco [A], N26_Farmacia [A], N28_EmergenciaCaio [A], N28_EmergenciaCaio [B], N28_EmergenciaCaio [C], N31_CelaCustodia [A], N45_CaioNaRede [A], N45_CaioNaRede [B], N45_CaioNaRede [C] | N13_QuartoDeMira (variante), N15_MercadoNoturno (variante), N16_ClinicaAcougueiros (variante), N23_PortaoHospital (variante), N24_LeitoElena (variante), N26_Farmacia (variante), N27_ElenaAcorda (variante), N31_CelaCustodia (variante), N32_ElevadorTorre (variante), N39_MergulhoRede (variante), N39_MergulhoRede [D], N44_NucleoLotus (variante), N46_TelhadoInstituto (variante), N46_TelhadoInstituto [D], N47_PatioTrens (variante), N50_TransmissaoVerdade (variante), N50_TransmissaoVerdade [D], N51_AuditorioExame (variante), N51_AuditorioExame [D] |
| `lotus_em_leo` | N20_CapturaBeco [C], N36_ArmadilhaVance [C], N37_QuedaTorre [C], N47_PatioTrens [C], N51_AuditorioExame [B] | N13_QuartoDeMira (variante), N22_FugaTrilhos (variante), N37_QuedaTorre [C], N39_MergulhoRede (variante), N44_NucleoLotus (variante), N52_UltimoUpload [C], N53_PontoSemRetorno (variante), N53_PontoSemRetorno [B] |
| `lotus_state` | N01_Pedido [C], N04_CodigoSenciente [A], N07_Servidores [C], N08_ConversaMaquina [A], N08_ConversaMaquina [B], N08_ConversaMaquina [C], N12_PulsoEMP (entrada), N12_PulsoEMP [B], N19_LeilaoNegro [A], N25_CorredorDrones [B], N28_EmergenciaCaio [B], N30_GabineteVance [A], N30_GabineteVance [B], N33_LabMilitar [B], N34_CofreDados [C], N35_SalaConselho [A], N35_SalaConselho [B], N36_ArmadilhaVance [A], N41_InfeccaoMetropolitana [A], N41_InfeccaoMetropolitana [B], N41_InfeccaoMetropolitana [C], N44_NucleoLotus [B], N44_NucleoLotus [C], N48_CidadeSilencio [A], N52_UltimoUpload [A], N54_AmanhecerVitoria [A], N54_AmanhecerVitoria [B] | N13_QuartoDeMira (variante), N23_PortaoHospital (variante), N25_CorredorDrones (variante), N28_EmergenciaCaio (variante), N44_NucleoLotus (variante), N46_TelhadoInstituto (variante) |
| `mae_status` | N09_FraudeTerminal [A], N09_FraudeTerminal [B], N24_LeitoElena [B], N24_LeitoElena [C], N25_CorredorDrones [A], N27_ElenaAcorda (entrada), N35_SalaConselho [A] | N24_LeitoElena (variante), N29_LutoCorredor (variante), N41_InfeccaoMetropolitana (variante), N45_CaioNaRede (variante), N46_TelhadoInstituto (variante), N46_TelhadoInstituto [D], N50_TransmissaoVerdade (variante), N50_TransmissaoVerdade [D], N51_AuditorioExame (variante), N51_AuditorioExame [D] |
| `omnicorp` | N18_SubRede [A], N18_SubRede [C], N29_LutoCorredor [A], N30_GabineteVance [A], N30_GabineteVance [B], N31_CelaCustodia [A], N33_LabMilitar [A], N33_LabMilitar [B], N35_SalaConselho [A], N35_SalaConselho [B], N35_SalaConselho [C], N36_ArmadilhaVance [A], N36_ArmadilhaVance [B], N50_TransmissaoVerdade [C], N54_AmanhecerVitoria [B] | HUD / Finais |

## Ecos (persistem no Loop Ouroboros)

| Chave | Onde é definida | Onde é lida |
|---|---|---|
| `elena` | N27_ElenaAcorda (entrada) | N01_Pedido (variante), N01_Pedido [D], N32_ElevadorTorre [D] |
| `espelho` | N42_EspelhoNeural (entrada) | HUD / Finais |
| `nyx` | N43_GuiaDeNyx (entrada) | HUD / Finais |
| `ouroboros` | N38_ProjetoOuroboros (entrada) | N30_GabineteVance (variante), N30_GabineteVance [D], N32_ElevadorTorre [D], N42_EspelhoNeural (variante), N44_NucleoLotus (variante) |

## Itens do Inventário

| Chave | Onde é definida | Onde é lida |
|---|---|---|
| `apolice` | N05_VozDeElena (entrada), N27_ElenaAcorda (entrada) | N30_GabineteVance (variante), N30_GabineteVance [D] |
| `arquivo_omni` | N07_Servidores [B] | N30_GabineteVance [D] |
| `drive` | N06_Dutos [B], N08_ConversaMaquina [C] | N15_MercadoNoturno (variante), N15_MercadoNoturno [D] |
| `estabilizador` | N26_Farmacia [A], N26_Farmacia [B] | N53_PontoSemRetorno (variante), N53_PontoSemRetorno [C] |
| `neurofoco` | N17_BarNeon [A] | HUD / Finais |
| `provas` | N34_CofreDados [A], N34_CofreDados [B] | N35_SalaConselho (variante), N35_SalaConselho [A], N46_TelhadoInstituto (variante), N46_TelhadoInstituto [D], N50_TransmissaoVerdade (variante), N50_TransmissaoVerdade [D], N51_AuditorioExame (variante), N51_AuditorioExame [D] |
| `trava_etica` | N13_QuartoDeMira [A] | N28_EmergenciaCaio (variante), N35_SalaConselho (variante), N35_SalaConselho [A], N41_InfeccaoMetropolitana (variante), N41_InfeccaoMetropolitana [C], N46_TelhadoInstituto (variante), N46_TelhadoInstituto [D], N50_TransmissaoVerdade (variante), N50_TransmissaoVerdade [D], N51_AuditorioExame (variante), N51_AuditorioExame [D] |

## Flags de Controle e Rotas

| Chave | Onde é definida | Onde é lida |
|---|---|---|
| `avisou_caio` | N11_Denuncia [B] | N14_RastroNaChuva (variante) |
| `drive_buscado` | N06_Dutos [B] | N02_OlhosDeVidro (variante), N06_Dutos (variante), N06_Dutos [B] |
| `estabilizador_usado` | N26_Farmacia [B] | N26_Farmacia [B] |
| `ia_fragmentada` | N12_PulsoEMP [B] | N08_ConversaMaquina (variante) |
| `mira_aliada` | N13_QuartoDeMira (entrada) | N23_PortaoHospital (variante), N40_FirewallNegro (variante) |
| `neurofoco_comprado` | N17_BarNeon [A] | N17_BarNeon [A] |
| `nyx_traiu` | N43_GuiaDeNyx [C] | N13_QuartoDeMira (variante), N25_CorredorDrones (variante), N40_FirewallNegro (variante) |
| `rebeldes_aliados` | N18_SubRede [A], N18_SubRede [B] | N25_CorredorDrones (variante), N32_ElevadorTorre (variante), N47_PatioTrens (variante) |
| `sabotagem` | N19_LeilaoNegro [B], N30_GabineteVance [C] | HUD / Finais |

## Saídas de Loops

- `N06_Dutos [B] -> N02_OlhosDeVidro`: uso único (`notFlag: drive_buscado`).
- `N17_BarNeon [A] -> N15_MercadoNoturno`: uso único (`notFlag: neurofoco_comprado`).
- `N12 -> N08`, `N40 -> N13`, `N26 -> N24`: nenhuma cena destino aponta de volta para a origem.
- `N38 -> N32`: `N32` oferece 3 saídas fora da câmara (`N35`, `N33`, `N34`).
- `N15_MercadoNoturno` (Hub): avança o relógio a cada visita; com `$minutos >= 420` (07:00), força saída para `N46_TelhadoInstituto`.
- `N55_Despertar` (Loop Ouroboros): soma `+1` em `$loop` e `+15` de psicose permanente; com `$loop >= 3`, força saída para `F8_EcoInfinito`.
- Ciberpsicose (`$psicose >= 100`): `Config.navigation.override` redireciona para `N53_PontoSemRetorno`, que leva a `F1_SinapseVermelha`, `N55_Despertar` (se `lotus_em_leo`) ou `N46_TelhadoInstituto` (se `estabilizador`).
