import { page, route } from '@cocojs/mvc';
import SideMenu from '@/view/side-menu';
import { Header1, Header2, Card } from 'coco-official-website-kit';
import ContentLayout from '../../layout/content-layout';

@route('/reference/service')
@page()
class ReferenceServicePage {
    render() {
        return (
            <ContentLayout sideMenu={<SideMenu type={'reference'} />}>
                <Header1>@service</Header1>
                <Header2>装饰class</Header2>
                <Card>
                    <div>注意</div>
                    <ul className={'list-disc pl-5'}>
                        <li>service 与后端 MVC 框架中的 service 定位一致，用于提供单一业务模块的标准化接口与业务逻辑</li>
                        <li>在分层架构中，view 层相当于接入层（负责交互与数据格式化），调用 service 层；service 层向下调用 util 层完成具体能力</li>
                        <li>service 中不应该包含任何 UI 相关的装饰器和视图逻辑，避免反向耦合视图层</li>
                        <li>对于非常简单的业务模块，无需强行封装 service，view 层可以直接调用 util / api 组件</li>
                        <li>源文件建议放在 src/service 文件夹下</li>
                    </ul>
                </Card>
            </ContentLayout>
        );
    }
}

export default ReferenceServicePage;
