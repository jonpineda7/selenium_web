from django.urls import path
from .views import ProjectGascopack, ProjectListView, ProjectGrafana, ProjectGascontigo, ConsumirApigrafana, \
    ProjectLinks, ProjectDatosPrueba, ProjectData, ProjectJira, ProjectPagoEnLinea, ProcessExcelView, UploadExcelView, \
    ProjectGlobal, ProjectLuz, ProjectAux, UploadExcelCa, ProjectMobile, ProjectAut

projects_patterns = ([
                         path('', ProjectListView.as_view(), name='projects'),
                         path('gascopack/', ProjectGascopack.as_view(), name='gascopack'),
                         path('gascontigo/', ProjectGascontigo.as_view(), name='gascontigo'),
                         path('gascoluz/', ProjectLuz.as_view(), name='gascoluz'),
                         path('grafana/', ProjectGrafana.as_view(), name='grafana'),
                         path('links/', ProjectLinks.as_view(), name='links'),
                         path('datosp/', ProjectDatosPrueba.as_view(), name='datosp'),
                         path('data/', ProjectData.as_view(), name='data'),
                         path('api-sms/', ConsumirApigrafana.as_view(), name='apisms'),
                         path('jira/', ProjectJira.as_view(), name='jira'),
                         path('pagoenlinea/', ProjectPagoEnLinea.as_view(), name='pagoenlinea'),
                         path('process_excel/', ProcessExcelView.as_view(), name='process_excel'),
                         path('process_hu/', UploadExcelView.as_view(), name='process_hu'),
                         path('process_ca/', UploadExcelCa.as_view(), name='process_ca'),
                         path('global/', ProjectGlobal.as_view(), name='global'),
                         path('aux/', ProjectAux.as_view(), name='aux'),
                         path('mobile/', ProjectMobile.as_view(), name='mobile')
                     ], "projects")

aut_patterns = ([
                         path('', ProjectAut.as_view(), name='aut'),
                     ], "aut")
