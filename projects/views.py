from django.views.generic.base import TemplateView
from django.contrib.admin.views.decorators import staff_member_required
from django.utils.decorators import method_decorator
from django.http import JsonResponse
from django.views import View
from django.http import JsonResponse
import pandas as pd
from django.views.decorators.csrf import csrf_exempt
import requests
from django.contrib.auth.decorators import permission_required
from django.contrib.auth.mixins import PermissionRequiredMixin
from django.utils.decorators import method_decorator
from django.contrib.auth.models import Group


# Create your views here.

@method_decorator(staff_member_required, name='dispatch')
class ProjectListView(TemplateView):
    template_name = "projects/page_home.html"

@method_decorator(permission_required('Modulo.view_gascopacks', login_url="home"), name='dispatch')
@method_decorator(staff_member_required(login_url='login'), name='dispatch')
class ProjectGascopack(TemplateView):
    template_name = "projects/page_gascopack.html"


@method_decorator(staff_member_required(login_url='login'), name='dispatch')
class ProjectGrafana(TemplateView):
    template_name = "projects/page_grafana.html"

@method_decorator(permission_required('Modulo.view_gascontigo', login_url="home"), name='dispatch')
@method_decorator(staff_member_required(login_url='login'), name='dispatch')
class ProjectGascontigo(TemplateView):
    template_name = "projects/page_gascontigo.html"
@method_decorator(permission_required('Modulo.view_gascoluz', login_url="home"), name='dispatch')
@method_decorator(staff_member_required(login_url='login'), name='dispatch')
class ProjectLuz(TemplateView):
    template_name = "projects/page_gascoluz.html"

@method_decorator(permission_required('Modulo.view_links', login_url="home"), name='dispatch')
@method_decorator(staff_member_required(login_url='login'), name='dispatch')
class ProjectLinks(TemplateView):
    template_name = "projects/page_links.html"

@method_decorator(permission_required('Modulo.view_info', login_url="home"), name='dispatch')
@method_decorator(staff_member_required(login_url='login'), name='dispatch')
class ProjectDatosPrueba(TemplateView):
    template_name = "projects/page_datosprueba.html"


@method_decorator(staff_member_required(login_url='login'), name='dispatch')
class ProjectData(TemplateView):
    template_name = "projects/page_data.html"

@method_decorator(permission_required('Modulo.view_metrica', login_url="home"), name='dispatch')
@method_decorator(staff_member_required(login_url='login'), name='dispatch')
class ProjectJira(TemplateView):
    template_name = "projects/page_jira.html"

@method_decorator(permission_required('Modulo.view_pagoenlinea', login_url="home"), name='dispatch')
@method_decorator(staff_member_required(login_url='login'), name='dispatch')
class ProjectPagoEnLinea(TemplateView):
    template_name = "projects/page_pagoenlinea.html"
@method_decorator(permission_required('Modulo.view_global', login_url="home"), name='dispatch')
@method_decorator(staff_member_required(login_url='login'), name='dispatch')
class ProjectGlobal(TemplateView):
    template_name = "projects/page_global.html"
@method_decorator(permission_required('Modulo.view_aux', login_url="home"), name='dispatch')
@method_decorator(staff_member_required(login_url='login'), name='dispatch')
class ProjectAux(TemplateView):
    template_name = "projects/page_aux.html"

@method_decorator(permission_required('Modulo.view_mobile', login_url="home"), name='dispatch')
@method_decorator(staff_member_required(login_url='login'), name='dispatch')
class ProjectMobile(TemplateView):
    template_name = "projects/page_mobile.html"

@method_decorator(permission_required('Modulo.view_aut', login_url="home"), name='dispatch')
@method_decorator(staff_member_required(login_url='login'), name='dispatch')
class ProjectAut(TemplateView):
    template_name = "projects/page_aut.html"

class ProcessExcelView(TemplateView):
    template_name = "projects/page_pagoenlinea.html"

    @method_decorator(csrf_exempt)
    def dispatch(self, *args, **kwargs):
        return super().dispatch(*args, **kwargs)

    def post(self, request):
        if 'excel_file' in request.FILES:
            excel_file = request.FILES['excel_file']
            if excel_file.name.endswith(('.xlsx', '.xls')):
                try:
                    df = pd.read_excel(excel_file)
                    records = df.where(pd.notna(df), None).to_dict(orient='records')

                    flask_server_url = 'https://coruscant.gascosistemas.com/apihelper/insertcpjira'
                    response = requests.post(flask_server_url, json=records)

                    return JsonResponse(records, safe=False)
                except Exception as e:
                    return JsonResponse({'error': 'Error al procesar el archivo Excel.'}, status=400)
        return JsonResponse({'error': 'No se ha proporcionado un archivo válido o la solicitud no es POST.'},
                            status=400)


class UploadExcelView(TemplateView):
    template_name = "projects/page_pagoenlinea.html"

    @method_decorator(csrf_exempt)
    def dispatch(self, *args, **kwargs):
        return super().dispatch(*args, **kwargs)

    def post(self, request):

        if 'excel_file' in request.FILES:
            excel_file = request.FILES['excel_file']
            if excel_file.name.endswith(('.xlsx', '.xls')):

                try:
                    df = pd.read_excel(excel_file)
                    records = df.where(pd.notna(df), None).to_dict(orient='records')
                    flask_server_url = 'https://coruscant.gascosistemas.com/apihelper/inserthujira'
                    #flask_server_url = 'http://0.0.0.0:7000/apihelper/inserthujira'
                    response = requests.post(flask_server_url, json=records)

                    return JsonResponse(records, safe=False)
                except Exception as e:
                    return JsonResponse({'error': 'Error al procesar el archivo Excel.'}, status=400)
        return JsonResponse({'error': 'No se ha proporcionado un archivo válido o la solicitud no es POST.'},
                            status=400)

class UploadExcelCa(TemplateView):
    template_name = "projects/page_pagoenlinea.html"
    @method_decorator(csrf_exempt)
    def dispatch(self, *args, **kwargs):
        return super().dispatch(*args, **kwargs)

    def post(self, request):

        if 'excel_file' in request.FILES:
            excel_file = request.FILES['excel_file']
            if excel_file.name.endswith(('.xlsx', '.xls')):

                try:
                    df = pd.read_excel(excel_file)
                    records = df.where(pd.notna(df), None).to_dict(orient='records')
                    flask_server_url = 'https://coruscant.gascosistemas.com/apihelper/get_ca_jira'
                    #flask_server_url = 'http://0.0.0.0:8080/apihelper/get_ca_jira'
                    response = requests.post(flask_server_url, json=records)

                    return JsonResponse(records, safe=False)
                except Exception as e:
                    return JsonResponse({'error': 'Error al procesar el archivo Excel.'}, status=400)
        return JsonResponse({'error': 'No se ha proporcionado un archivo válido o la solicitud no es POST.'},
                            status=400)


class ConsumirApigrafana(View):
    def get(self, request):
        response = request.get('http://54.162.154.245:8080/get_code_sms')

        if response.status_code == 200:
            data = response.json()
            return JsonResponse(data)
        else:
            return JsonResponse({'error': 'No es posible obtener datos de la API'}, status=500)


