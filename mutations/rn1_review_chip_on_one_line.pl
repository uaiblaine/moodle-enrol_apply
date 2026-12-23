# RN1: the review page's chips keep to one line.
s/(    text-align: start;\n    white-space: )normal;(\n\}\n\n\.enrol_apply-reviewstrip \.enrol_apply-statuschip-pending)/$1nowrap;$2/;
