import { route, page, reactive } from '@cocojs/mvc';
import SideMenu from '@/view/side-menu';
import { Header1, Code, Card, Cd, Header2, Header3 } from 'coco-official-website-kit';
import ContentLayout from '@/layout/content-layout';

@route('/learn/service-component')
@page()
class LearnServiceComponentPage {
    code = `
import {service, autowired, LocalStorage} from "@cocojs/mvc";
import LoginApi from "@/api/login-api";

@service()
class LoginService {
  // 忽略LoginApi和LocalStorage的具体实现
  loginApi: LoginApi;
  localStorage: LocalStorage;

  // 账密登录
  async login(username: string, password: string) {
    try {
      const token = await this.loginApi.login(username, password);
      this.localStorage.set('token', token);
      return true;
    } catch (e) {
      return false
    }
  }

  // 单点登录
  async ssoLogin(ticket: string) {
    try {
      const token = await this.loginApi.ssoLogin(ticket);
      this.localStorage.set('token', token);
      return true;
    } catch (e) {
      return false
    }
  }

  // 登出
  async logout() {
    try {
      await this.loginApi.logout();
      this.localStorage.remove('token');
      return true;
    } catch (e) {
      return false
    }
  }
}

export default LoginService;
  `;

    render() {
        return (
            <ContentLayout sideMenu={<SideMenu />}>
                <Header1>服务组件</Header1>
                <Header2>副作用</Header2>
                <div>
                    在前端领域中，我们经常听到一个概念叫副作用，指的是渲染过程中调用外部API的操作，例如：调用
                    <Cd>localStorage</Cd>，<Cd>setTimeout</Cd>，
                    <Cd>addEventListener</Cd>，<Cd>fetch</Cd>等等。 我们可以简单的分为 2
                    类：UI副作用和数据副作用：
                    <div>1. UI副作用：是指包含和用户交互相关的副作用，例如</div>
                    <ul className={'list-disc pl-5'}>
                        <li>input.focus()</li>
                        <li>element.innerText = "hello"</li>
                        <li>element.style.color = "red"</li>
                        <li>window.addEventListener('resize', handler)</li>
                        <li>history.pushState()</li>
                        <li>window.location.href = '...'</li>
                        <li>window.open(...)</li>
                        <li>ctx.fillRect(0, 0, 100, 100)</li>
                        <li>audio.play()</li>
                    </ul>
                    <div>2. 数据副作用：是指和数据处理相关的副作用，例如：</div>
                    <ul className={'list-disc pl-5'}>
                        <li>fetch('/api/data')</li>
                        <li>axios.get('/api/data')</li>
                        <li>XMLHttpRequest</li>
                        <li>new WebSocket('wss://...')</li>
                        <li>new EventSource('/events')</li>
                        <li>localStorage.setItem('key', 'value')</li>
                        <li>sessionStorage.setItem('key', 'value')</li>
                        <li>cookie.setItem('key', 'value')</li>
                        <li>indexedDB.open('myDB')</li>
                        <li>caches.open('v1').then(...)</li>
                        <li>window.myGlobal = 42</li>
                    </ul>
                    还有一些副作用可能不能归类于上面 2 类，例如：
                    <ul className={'list-disc pl-5'}>
                        <li>setTimeout(function() {}, 1000)</li>
                        <li>setInterval(function() {}, 1000)</li>
                        <li>Promise.resolve().then(...)</li>
                    </ul>
                    举一个例子来说剥离数据副作用的用处：假设需要提供2种登录方式：账密登录和单点登录，那么大体的代码如下：
                    <Code code={this.code} />
                    这里使用一个服务类封装了登录模块的标准化业务接口与逻辑，<Cd>LoginApi</Cd>和
                    <Cd>LocalStorage</Cd>
                    属于工具层，只提供基础能力。重点是任意视图组件都可以直接复用这些标准化的业务接口且不会导致页面意外重新渲染；
                    将来如果需要添加扫码登录，只需要在 <Cd>LoginService</Cd> 中新增一个扫码登录方法即可，非常清晰。
                    总结一下拆分出服务层（Service）的好处：
                    <ol className={'list-disc pl-5'}>
                        <li>单一业务模块高内聚，接口标准化，易于扩展</li>
                        <li>比复用视图组件粒度更小、更精确，与具体 UI 解耦</li>
                        <li>不用担心触发不必要的页面重新渲染</li>
                    </ol>
                    coco-mvc 提供了 <Cd>@service</Cd> 装饰器标记服务组件，定位与后端 MVC 框架中的 Service 层完全一致：
                    用于提供单一业务模块的所有接口与业务逻辑，向上被视图层调用，向下调用工具层（<Cd>@util</Cd>、<Cd>@api</Cd> 等）。
                    <Card>
                        <div>
                            在传统后端 MVC 中，Controller 是接入层，用于抹平不同的接入方式与参数格式，Service 则提供标准化的业务服务。
                            对应到 coco-mvc 中，<strong>View 层就是接入层</strong>，负责用户交互和视图数据格式化；
                            <strong>Service 层提供标准化的业务服务</strong>，向上承接 View 层调用，向下编排 Util 工具层。
                        </div>
                        <div>
                            在软件工程领域，我们希望 UI 和业务分离，并确保视图层单向依赖服务层提供的接口——因为页面变化频繁，而业务逻辑相对稳定，让不稳定的页面依赖稳定的服务，有助于大幅提升代码的可维护性。
                        </div>
                    </Card>
                </div>
                <Header2>使用场景</Header2>
                很多情况下，后端接口返回的数据可以直接用来渲染页面，但确实也存在不少需要沉淀业务服务的场景，例如：
                <ul className={'list-disc pl-5'}>
                    <li>需要顺序或并发编排多个后端接口（<Cd>@api</Cd>）</li>
                    <li>
                        需要组合调用 localStorage、sessionStorage、cookie 等浏览器存储或工具能力
                    </li>
                    <li>需要处理较复杂的业务逻辑、状态流转或数据转换，并供多个视图组件复用</li>
                </ul>
                <Card>
                    如果某个业务模块非常简单，后端接口返回的数据可以直接使用，还需要封装一层 Service 吗？
                    答案是<strong>不需要</strong>。对于过于简单的模块，强行增加一层封装没有意义，View 层完全可以直接调用 Util / Api 工具组件；当业务变复杂、需要编排多个工具或被多处复用时，再提取为
                    Service 组件也不迟。
                </Card>
            </ContentLayout>
        );
    }
}

export default LearnServiceComponentPage;
