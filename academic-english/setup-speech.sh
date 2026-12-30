#!/usr/bin/env bash
# Run only in Azure Cloud Shell / signed-in Azure CLI after approving deployment.
# F0 only. Does not recreate the existing voice app or change OPENAI_API_KEY/DEBATE_ACCESS.
set -euo pipefail
app="ae-voice-nf2c6uccectve"
group="$(az functionapp list --query "[?name=='$app'].resourceGroup | [0]" -o tsv)"
[[ -n "$group" ]] || { echo "Existing voice app not found in current subscription. Select the correct subscription."; exit 1; }
region="$(az functionapp show --resource-group "$group" --name "$app" --query location -o tsv)"
speech="ae-speech-nf2c6uccectve"
echo "Existing app: $app; group: $group; region: $region"
echo "Only F0 Speech will be used. No paid-tier fallback. Adding app settings may briefly restart voice service."
read -r -p "Deploy Speech F0 and pronunciation function? Type YES: " answer
[[ "$answer" == "YES" ]] || exit 1
if az cognitiveservices account show --name "$speech" --resource-group "$group" --output none 2>/dev/null; then
  sku="$(az cognitiveservices account show --name "$speech" --resource-group "$group" --query sku.name -o tsv)"
  kind="$(az cognitiveservices account show --name "$speech" --resource-group "$group" --query kind -o tsv)"
  [[ "$sku" == "F0" && "$kind" == "SpeechServices" ]] || { echo "Existing resource is not Speech F0; stopping."; exit 1; }
else
  az cognitiveservices account create --name "$speech" --resource-group "$group" --kind SpeechServices --sku F0 --location "$region" --custom-domain "$speech" --yes --output none
fi
# Keys are never printed or written to files. Do not use shell tracing.
key="$(az cognitiveservices account keys list --name "$speech" --resource-group "$group" --query key1 -o tsv)"
[[ -n "$key" ]] || exit 1
az functionapp config appsettings set --resource-group "$group" --name "$app" --settings "SPEECH_RESOURCE_NAME=$speech" "SPEECH_RESOURCE_KEY=$key" --output none
unset key
az deployment group create --resource-group "$group" --mode Incremental --template-file "$(dirname "$0")/speech-azuredeploy.json" --parameters functionAppName="$app" --output none
echo "Pronunciation function deployed. Test one short recording in Video Academy."
