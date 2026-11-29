# Clinical Trial Cohort Data Dictionary

Canonical dataset documentation and variable definitions for clinical treatment response modeling.

Ranges below are the **observed bounds in the shipped cohort** (`backend/data/processed/cleaned_drug_dataset.csv`, 1,000 records). The inference API accepts a wider clinical envelope defined by `CLINICAL_BOUNDS` in `backend/src/config.py` and enforced by Pydantic field constraints (Age 1–120, Dosage 5–2000 mg, Duration 1–365 days) — inputs outside those bounds are rejected with HTTP 422.

| Variable Name | Type | Storage | Permissible Range / Values | Description |
| :--- | :--- | :--- | :--- | :--- |
| `Patient_ID` | String | `str` | `P0001` – `P1000` (`P####` format) | Anonymized clinical trial subject token |
| `Age` | Integer | `int64` | `18` – `79` years | Chronological patient age at baseline |
| `Gender` | Categorical | `str` | `Male`, `Female` | Biological sex stratification |
| `Condition` | Categorical | `str` | `Hypertension`, `Depression`, `Diabetes`, `Infection`, `Pain Relief` | Primary clinical indication under study |
| `Drug_Name` | Categorical | `str` | See mapped compounds below | Active pharmacological agent prescribed |
| `Dosage_mg` | Numeric | `float64` | `50.0` – `850.0` mg | Administered unit dosage |
| `Treatment_Duration_days`| Integer | `int64` | `5` – `59` days | Prescribed duration of therapeutic course |
| `Side_Effects` | Categorical | `str` | 30 adverse event tokens | Clinically reported side effect phenotype. **Recorded in the raw cohort but not a model feature** — excluded from `FEATURES` in `backend/src/config.py` |
| `Improvement_Score` | Numeric | `float64` | `2.5` – `10.0` | Primary clinical endpoint: therapeutic efficacy score. **Training target only** (`TARGET_FEATURE`), never an input feature |

---

## Approved Condition-to-Drug Formulations

- **Hypertension**: Amlodipine, Metoprolol, Losartan
- **Depression**: Sertraline, Bupropion, Escitalopram
- **Diabetes**: Metformin, Glipizide, Insulin Glargine
- **Infection**: Ciprofloxacin, Amoxicillin, Azithromycin
- **Pain Relief**: Ibuprofen, Paracetamol, Tramadol
